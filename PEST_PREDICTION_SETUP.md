# Pest Prediction Setup Guide

## Overview
This guide will help you set up the pest prediction functionality in your React Native app that uses AI-powered image classification.

## Prerequisites

1. **Python Environment** (for Flask API)
   - Python 3.8 or higher
   - Required packages: `flask`, `tensorflow`, `pillow`, `numpy`, `flask-cors`

2. **React Native Environment**
   - Node.js 14 or higher
   - Expo CLI
   - React Native development environment

## Setup Steps

### 1. Install Python Dependencies

```bash
# Navigate to your project directory
cd "d:\SecondSem\krishi darpan\mobile app\agri1now"

# Install required Python packages
pip install flask tensorflow pillow numpy flask-cors
```

### 2. Verify Required Files

Make sure these files are present in your project:
- `pest_classification_api.py` - Flask API server
- `pests_model.keras` - Trained ML model
- `pestANDpesticides.json` - Pest and pesticide data

### 3. Start the Flask API Server

```bash
# Start the API server (will run on http://localhost:5002)
python pest_classification_api.py
```

You should see output like:
```
🚀 Starting Pest Classification API...
✅ Model and data loaded successfully!
🌐 Starting Flask server...
 * Running on all addresses (0.0.0.0)
 * Running on http://127.0.0.1:5002
 * Running on http://[your-ip]:5002
```

### 4. Configure API URL (for physical device testing)

If testing on a physical device, update the API configuration:

1. Open `src/config/apiConfig.ts`
2. Find your computer's IP address:
   - Windows: `ipconfig` (look for IPv4 Address)
   - Mac/Linux: `ifconfig` or `ip addr`
3. Update the `DEVELOPMENT_URL` with your IP:
   ```typescript
   DEVELOPMENT_URL: 'http://YOUR_IP_ADDRESS:5002',
   ```
4. Change `CURRENT_ENV` to `'DEVELOPMENT'`

### 5. Install React Native Dependencies

```bash
# Install expo dependencies (if not already installed)
npm install

# Start the React Native development server
npm start
```

### 6. Test the App

1. Open the app on your device/emulator
2. Navigate to "Pest Management" screen
3. Tap "Upload Plant Photo"
4. Take a photo or select from gallery
5. Tap "Analyze" and wait for results

## API Endpoints

The Flask API provides these endpoints:

- `GET /api/health` - Check if API is running
- `POST /api/classify` - Classify pest from image
- `GET /api/model-info` - Get model information
- `GET /api/pest-info/<pest_name>` - Get specific pest info

## Troubleshooting

### API Connection Issues

1. **"Network request failed"**
   - Check if Flask server is running
   - Verify the API URL in `apiConfig.ts`
   - For physical devices, use computer's IP address

2. **"Model not loaded"**
   - Ensure `pests_model.keras` file exists
   - Check Python console for model loading errors

3. **"No predictions received"**
   - Check image format (should be JPEG/PNG)
   - Verify image is not corrupted
   - Check Flask server logs

### Common Fixes

```bash
# Restart Flask server if it becomes unresponsive
python pest_classification_api.py

# Clear React Native cache if having issues
npx expo start --clear

# Reinstall dependencies if needed
npm install
```

## File Structure

```
project/
├── pest_classification_api.py      # Flask API server
├── pests_model.keras              # ML model file
├── pestANDpesticides.json         # Pest data
├── src/
│   ├── config/
│   │   └── apiConfig.ts           # API configuration
│   └── screens/
│       └── PesticidePhotoScreen.tsx  # Main photo capture screen
├── screens/
│   ├── PestManagementScreen.tsx   # Pest management main screen
│   └── PhotoDiagnosisResultScreen.tsx  # Results display
└── package.json
```

## Features Implemented

✅ Camera/Gallery image selection
✅ Real-time AI pest classification
✅ Confidence score display
✅ Pesticide recommendations
✅ Alternative organic treatment options
✅ Offline fallback mode
✅ Error handling and user feedback

## Next Steps

1. Deploy Flask API to a cloud server for production use
2. Add more pest species to the model
3. Implement user feedback system for improving accuracy
4. Add location-based pest recommendations