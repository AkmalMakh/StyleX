# StyleX - Personal Style Assistant

A React Native app for color analysis and personal styling built with TypeScript.

## 🎨 Features

- **Welcome Screen**: Beautiful landing page with call-to-action
- **Color Analysis Results**: Personalized color palette based on seasonal color analysis
- **React Navigation**: Smooth navigation between screens
- **TypeScript**: Full type safety
- **Modern UI**: Clean design with warm autumn colors matching the provided HTML design

## 📱 Screens

### 1. Welcome Screen
- App introduction: "Welcome to StyleX - Your Personal Style Assistant"
- Call-to-action button to view sample user data
- Clean, modern design with primary orange accent color

### 2. Color Analysis Screen
- Personal color season result (Autumn Warm / 가을 웜톤)
- Three key metrics:
  - Confidence: 95%
  - Undertone: Warm
  - Contrast: Medium
- Color palette grid with 9 best colors
- Bottom navigation bar (Shop, Discover, Settings)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd StyleX
npm install
```

### 2. Install iOS Pods (macOS only)

```bash
cd ios
pod install
cd ..
```

### 3. Run the App

**For iOS:**
```bash
npm run ios
```

**For Android:**
```bash
npm run android
```

**Start Metro bundler (if needed):**
```bash
npm start
```

## 📦 Dependencies

- `react`: 19.1.1
- `react-native`: 0.82.1
- `@react-navigation/native`: ^6.1.9
- `@react-navigation/native-stack`: ^6.9.17
- `react-native-safe-area-context`: ^5.5.2
- `react-native-screens`: ^3.29.0
- `typescript`: ^5.8.3

## 📁 Project Structure

```
StyleX/
├── src/
│   └── screens/
│       ├── WelcomeScreen.tsx
│       └── ColorAnalysisScreen.tsx
├── ios/                    # iOS native code
├── android/                # Android native code
├── App.tsx                 # Main app with navigation
├── index.js                # Entry point
├── package.json            # Dependencies
└── tsconfig.json           # TypeScript config
```

## 🎨 Design System

- **Primary Color**: #ee6c2b (Orange)
- **Background Light**: #f8f6f6
- **Background Dark**: #221610
- **Font**: System default (San Francisco on iOS, Roboto on Android)

## 🔧 Development

### Run Linter
```bash
npm run lint
```

### Run Tests
```bash
npm test
```

### Debug on Device

**iOS:**
```bash
npm run ios -- --device
```

**Android:**
```bash
npm run android -- --deviceId=DEVICE_ID
```

## 📝 Notes

- The app uses React Navigation for screen transitions
- All screens are built with TypeScript for type safety
- The design closely matches the provided HTML template
- Data files are located in `../data/` directory

## 🚧 Next Steps

- Integrate with actual color analysis API
- Add user profile functionality
- Connect to outfit.json and zara_data_extended.json
- Implement shopping feature
- Add settings screen

## 📄 License

Private project
