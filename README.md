# ShopNow - E-commerce Mobile App

A complete E-commerce mobile application built with React Native and Expo.

## 🚀 Quick Start

### 1. Open Terminal in Project Directory
```bash
cd "c:\Users\RANJITHA N\OneDrive\Documents\E-commerce"
```

### 2. Start Expo Server
```bash
npx expo start
```

### 3. Run on Device/Simulator

**Press these keys in the terminal:**

| Key | Action |
|-----|--------|
| `i` | Open iOS Simulator (requires macOS) |
| `a` | Open Android Emulator |
| `w` | Open in Web Browser |
| `q` | Show QR Code |

---

## 📱 Run on Physical Device

1. Install **Expo Go** app from App Store (iOS) or Play Store (Android)
2. Press `w` in terminal to show QR code
3. Scan QR code with Expo Go app

---

## 🔐 Demo Credentials

- **Username:** `johnd`
- **Password:** `m38rmF`

Or tap **"Continue as Guest"** to browse products without login.

---

## 📂 Project Structure

```
E-commerce/
├── App.js                    # Main entry point
├── package.json             # Dependencies
├── babel.config.js           # Babel config
├── app.json                 # Expo config
├── screens/
│   ├── SplashScreen.js      # Splash with auth check
│   ├── LoginScreen.js       # Login page
│   ├── RegisterScreen.js    # Registration page
│   ├── ProductListScreen.js # Products grid
│   ├── ProductDetailScreen.js # Product details
│   ├── CartScreen.js        # Shopping cart
│   └── ProfileScreen.js     # User profile
├── navigation/
│   └── AppNavigator.js     # Navigation setup
└── services/
    ├── api.js              # API calls
    └── storage.js          # AsyncStorage
```

---

## ✨ Features

- ✅ User authentication (login/register)
- ✅ Product listing with categories
- ✅ Product search and filtering
- ✅ Shopping cart with persistence
- ✅ User profile and settings
- ✅ Modern UI with React Navigation
- ✅ API integration with fakestoreapi.com

---

## 🛠️ Tech Stack

- React Native 0.76
- Expo 52
- React Navigation 6
- Axios
- AsyncStorage

---

## 📦 Install Dependencies (if needed)

```bash
npm install
npx expo install
```
