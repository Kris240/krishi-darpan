import * as Crypto from 'expo-crypto';
import * as FileSystem from 'expo-file-system/legacy';
import {
    AuthenticateResult,
    CreateUserResult,
    UpdateProfileResult,
    User,
    UsersDb
} from '../types/auth';

// Database file path
const DB_DIR = `${FileSystem.documentDirectory}db/`;
const DB_FILE = `${DB_DIR}users.txt`;

/**
 * Initialize the text database
 * Creates the db directory and seeds the file if it doesn't exist
 */
export async function initTextDb(): Promise<void> {
  try {
    // Ensure db directory exists
    const dirInfo = await FileSystem.getInfoAsync(DB_DIR);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(DB_DIR, { intermediates: true });
    }

    // Check if database file exists
    const fileInfo = await FileSystem.getInfoAsync(DB_FILE);
    if (!fileInfo.exists) {
      // Seed with empty database
      const initialDb: UsersDb = {
        users: [],
        session: { currentUserId: null }
      };
      await FileSystem.writeAsStringAsync(DB_FILE, JSON.stringify(initialDb, null, 2));
    }
  } catch (error) {
    console.error('Failed to initialize text database:', error);
    throw new Error('Database initialization failed');
  }
}

/**
 * Read the database from file
 */
export async function readDb(): Promise<UsersDb> {
  try {
    const content = await FileSystem.readAsStringAsync(DB_FILE);
    return JSON.parse(content) as UsersDb;
  } catch (error) {
    console.error('Failed to read database:', error);
    // Return default structure if read fails
    return {
      users: [],
      session: { currentUserId: null }
    };
  }
}

/**
 * Write to database using atomic operation (write to temp file then move)
 */
export async function writeDb(updater: (db: UsersDb) => UsersDb): Promise<void> {
  try {
    const currentDb = await readDb();
    const updatedDb = updater(currentDb);
    
    // Write to temporary file first
    const tempFile = `${DB_FILE}.tmp`;
    await FileSystem.writeAsStringAsync(tempFile, JSON.stringify(updatedDb, null, 2));
    
    // Atomic move
    await FileSystem.moveAsync({ from: tempFile, to: DB_FILE });
  } catch (error) {
    console.error('Failed to write database:', error);
    throw new Error('Database write failed');
  }
}

/**
 * Hash password using SHA-256
 */
export async function hashPassword(password: string): Promise<string> {
  try {
    return await Crypto.digestStringAsync(
      Crypto.CryptoDigestAlgorithm.SHA256,
      password,
      { encoding: Crypto.CryptoEncoding.HEX }
    );
  } catch (error) {
    console.error('Failed to hash password:', error);
    throw new Error('Password hashing failed');
  }
}

/**
 * Create a new user
 */
export async function createUser(
  mobile: string, 
  name: string, 
  password?: string
): Promise<CreateUserResult> {
  try {
    // Validate inputs
    if (!mobile || mobile.length < 10) {
      return 'invalid';
    }
    if (!name || name.length < 2) {
      return 'invalid';
    }

    // Normalize mobile number
    const normalizedMobile = mobile.startsWith('+91') ? mobile : `+91${mobile}`;

    const db = await readDb();
    
    // Check if user already exists
    const existingUser = db.users.find(u => u.mobile === normalizedMobile);
    if (existingUser) {
      return 'exists';
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9), // Simple UUID
      mobile: normalizedMobile,
      name: name.trim(),
      passwordHash: password && password.trim().length > 0 ? await hashPassword(password.trim()) : '',
      about: '',
      createdAt: new Date().toISOString()
    };

    // Add user and update database
    await writeDb(db => ({
      ...db,
      users: [...db.users, newUser],
      session: { currentUserId: newUser.id } // Auto-login after registration
    }));

    return 'ok';
  } catch (error) {
    console.error('Failed to create user:', error);
    return 'invalid';
  }
}

/**
 * Authenticate user
 */
export async function authenticate(
  mobile: string, 
  password?: string
): Promise<AuthenticateResult> {
  try {
    // Normalize mobile number
    const normalizedMobile = mobile.startsWith('+91') ? mobile : `+91${mobile}`;

    const db = await readDb();
    const user = db.users.find(u => u.mobile === normalizedMobile);
    
    if (!user) {
      return 'not_found';
    }

    // Check if user has no password (registered without password)
    const userHasPassword = user.passwordHash && user.passwordHash.length > 0;
    
    if (userHasPassword) {
      // User has a password, so password is required
      if (!password || password.trim().length === 0) {
        return 'bad_pw'; // Password required but not provided
      }
      
      // Verify the provided password
      const hashedPassword = await hashPassword(password.trim());
      if (user.passwordHash !== hashedPassword) {
        return 'bad_pw'; // Password incorrect
      }
    } else {
      // User has no password (quick login mode)
      // Allow login without password, ignore any password provided
    }

    // Update session
    await writeDb(db => ({
      ...db,
      session: { currentUserId: user.id }
    }));

    return 'ok';
  } catch (error) {
    console.error('Failed to authenticate:', error);
    return 'bad_pw';
  }
}

/**
 * Get current logged-in user
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const db = await readDb();
    if (!db.session.currentUserId) {
      return null;
    }

    const user = db.users.find(u => u.id === db.session.currentUserId);
    return user || null;
  } catch (error) {
    console.error('Failed to get current user:', error);
    return null;
  }
}

/**
 * Update user profile
 */
export async function updateProfile(
  partial: Pick<User, 'name' | 'about' | 'mobile'>
): Promise<UpdateProfileResult> {
  try {
    const db = await readDb();
    if (!db.session.currentUserId) {
      return 'no_user';
    }

    const userIndex = db.users.findIndex(u => u.id === db.session.currentUserId);
    if (userIndex === -1) {
      return 'no_user';
    }

    // Validate inputs
    if (partial.name && partial.name.length < 2) {
      return 'no_user'; // Use as validation error
    }
    if (partial.mobile && partial.mobile.length < 10) {
      return 'no_user'; // Use as validation error
    }

    // Normalize mobile if provided
    const normalizedMobile = partial.mobile 
      ? (partial.mobile.startsWith('+91') ? partial.mobile : `+91${partial.mobile}`)
      : undefined;

    // Update user
    await writeDb(db => {
      const updatedUsers = [...db.users];
      updatedUsers[userIndex] = {
        ...updatedUsers[userIndex],
        ...partial,
        ...(normalizedMobile && { mobile: normalizedMobile }),
        name: partial.name?.trim() || updatedUsers[userIndex].name,
        about: partial.about?.trim() || updatedUsers[userIndex].about
      };

      return {
        ...db,
        users: updatedUsers
      };
    });

    return 'ok';
  } catch (error) {
    console.error('Failed to update profile:', error);
    return 'no_user';
  }
}

/**
 * Check if user has a password
 */
export async function userHasPassword(mobile: string): Promise<boolean | null> {
  try {
    // Normalize mobile number
    const normalizedMobile = mobile.startsWith('+91') ? mobile : `+91${mobile}`;

    const db = await readDb();
    const user = db.users.find(u => u.mobile === normalizedMobile);
    
    if (!user) {
      return null; // User not found
    }

    return !!(user.passwordHash && user.passwordHash.length > 0);
  } catch (error) {
    console.error('Failed to check user password:', error);
    return null;
  }
}

/**
 * Logout current user
 */
export async function logout(): Promise<void> {
  try {
    await writeDb(db => ({
      ...db,
      session: { currentUserId: null }
    }));
  } catch (error) {
    console.error('Failed to logout:', error);
    throw new Error('Logout failed');
  }
}

/**
 * Check if user is logged in
 */
export async function isLoggedIn(): Promise<boolean> {
  try {
    const user = await getCurrentUser();
    return user !== null;
  } catch (error) {
    return false;
  }
}

/**
 * Get all users (for development/debugging only)
 */
export async function getAllUsers(): Promise<User[]> {
  try {
    const db = await readDb();
    return db.users;
  } catch (error) {
    console.error('Failed to get all users:', error);
    return [];
  }
}

/**
 * Reset database (for development/testing)
 */
export async function resetDatabase(): Promise<void> {
  try {
    const fileInfo = await FileSystem.getInfoAsync(DB_FILE);
    if (fileInfo.exists) {
      await FileSystem.deleteAsync(DB_FILE);
    }
    await initTextDb();
  } catch (error) {
    console.error('Failed to reset database:', error);
    throw new Error('Database reset failed');
  }
}