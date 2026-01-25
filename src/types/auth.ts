export interface User {
  id: string;
  mobile: string;
  name: string;
  passwordHash: string;
  about: string;
  createdAt: string; // ISO string
}

export interface Session {
  currentUserId: string | null;
}

export interface UsersDb {
  users: User[];
  session: Session;
}

export interface Profile {
  name: string;
  mobile: string;
  about: string;
}

export type AuthResult = 'ok' | 'exists' | 'invalid' | 'not_found' | 'bad_pw' | 'no_user';

export type CreateUserResult = 'ok' | 'exists' | 'invalid';
export type AuthenticateResult = 'ok' | 'not_found' | 'bad_pw';
export type UpdateProfileResult = 'ok' | 'no_user';