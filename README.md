# Agri - Smart Farming Assistant

An Expo React Native TypeScript app for smart farming management with user authentication, crop data, field management, weather tracking, and market prices.

## Features

### Core Features
- **User Authentication**: File-based registration/login with SHA-256 password hashing
- **Session Management**: Persistent user sessions with secure token storage
- **Field Management**: Track multiple fields with crop data and status monitoring
- **Task Management**: Create and manage farming tasks with priority levels
- **Weather Integration**: Weather data and forecasts for informed decision making
- **Market Prices**: Real-time crop pricing with MSP (Minimum Support Price) data
- **Chat Support**: In-app messaging and support system
- **Disease Diagnosis**: Crop health monitoring and diagnosis tools

### Authentication System
- Welcome screen with app introduction
- User registration with profile information
- Secure login with password hashing
- Profile editing and management
- Session persistence across app restarts
- Logout functionality

### Data Management
- **Text-based Database**: Simple file-based storage using expo-file-system
- **Crop Dataset**: Bundled read-only dataset with sample crop and pricing data
- **User Data**: Local storage for user profiles and session data
- **Secure Storage**: SHA-256 password hashing using expo-crypto

## Installation

### Prerequisites
- Node.js (v18 or higher)
- Expo CLI (`npm install -g @expo/cli`)
- Android Studio (for Android development) or Xcode (for iOS development)

### Setup Steps

1. **Clone and Install**
   ```bash
   cd agri
   npm install
   ```

2. **Start Development Server**
   ```bash
   npx expo start
   ```

3. **Run on Device/Simulator**
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **iOS**: Press `i` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal

## Usage

### First Time Setup
1. Launch the app to see the Welcome screen
2. Tap "Get Started" to proceed to registration
3. Fill in your profile information and create an account
4. Login with your credentials to access the main app

### Navigation
- **Home**: Dashboard with user info, quick stats, and sample crop data
- **Fields**: Manage your agricultural fields and crops
- **Plan**: Access market prices, weather data, and planning tools
- **Chat**: Support and messaging features
- **Diagnosis**: Crop health monitoring and disease diagnosis

### User Management
- **Profile**: Edit your profile information from the header menu
- **About**: Learn more about the app and its features  
- **Help & Support**: Access help documentation and support
- **Logout**: Sign out and return to the authentication flow

## Development

### Project Structure
```
src/
├── components/         # Reusable UI components
├── screens/           # Screen components organized by feature
│   ├── auth/         # Authentication screens
│   ├── home/         # Home dashboard
│   ├── fields/       # Field management
│   ├── profile/      # User profile screens
│   └── ...           # Other feature screens
├── storage/          # Data storage utilities
│   ├── txtDb.ts      # Text-based database for users
│   └── dataset.ts    # Crop dataset loader
├── hooks/            # Custom React hooks
├── theme/            # Design system and theming
├── types/            # TypeScript type definitions
└── mock/             # Mock data for development
```

### Key Files
- **`src/storage/txtDb.ts`**: Text-based database implementation
- **`assets/data/dataset.txt`**: Sample crop and pricing data
- **`src/hooks/useCurrentUser.ts`**: User authentication state management
- **`App.tsx`**: Main app navigation and authentication flow

### Reset Database
To reset the user database during development:

1. **From the app**: You can call the `resetDatabase()` function in development
2. **Manually**: Delete the app data and reinstall, or clear the expo cache

```bash
# Clear Expo cache and restart
npx expo start --clear
```

The app automatically initializes the database on first launch after reset.

### Customization
- **Theme**: Modify `src/theme/theme.ts` for colors, spacing, and typography
- **Mock Data**: Update files in `src/mock/` for development data
- **Dataset**: Replace `assets/data/dataset.txt` with your own crop data
- **Navigation**: Modify `App.tsx` for route changes

## Technical Details

### Dependencies
- **expo**: ~52.0.11 - Expo SDK framework
- **react-native**: 0.76.3 - React Native core
- **@react-navigation/native**: Navigation framework
- **@expo/vector-icons**: Icon library
- **expo-file-system**: File operations for data storage
- **expo-crypto**: Cryptographic functions for password hashing
- **expo-asset**: Asset management for bundled resources

### Data Storage
- **User Data**: Stored in `{DocumentDirectory}/users.txt` as JSON Lines
- **Session Data**: Stored in `{DocumentDirectory}/session.txt` as JSON
- **Crop Dataset**: Bundled in `assets/data/dataset.txt`, read-only

### Security
- Passwords are hashed using SHA-256 before storage
- Session tokens are generated and stored securely
- No sensitive data is stored in plain text

## Contributing

1. Follow the existing code structure and TypeScript patterns
2. Maintain the modular component architecture
3. Update this README when adding new features
4. Test authentication flows thoroughly
5. Ensure proper error handling for file operations

## License

This project is for educational and development purposes.