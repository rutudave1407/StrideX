# 🚶 StrideX — Smart Step Tracker App

StrideX is a modern React Native fitness tracking app built with Expo that tracks real-time walking steps, calories burned, distance traveled, active minutes, and daily fitness progress with a beautiful modern UI.

---

## ✨ Features

- Real-time step tracking using Expo Pedometer
- Live dashboard with fitness analytics
- Calories, distance & active minutes calculation
- Daily goal tracking
- Achievement & streak system
- Weekly activity charts
- Modern dark UI design
- Responsive mobile experience
- Android & iOS support

---

## 📱 Screens

- Dashboard
- History
- Goals
- Profile

---

## 🛠️ Tech Stack

- React Native
- Expo
- TypeScript
- Zustand
- Expo Sensors
- React Navigation
- React Native Chart Kit
- Expo Linear Gradient

---

## 📂 Project Structure

```txt
src/
 ├── components/
 ├── screens/
 ├── navigation/
 ├── hooks/
 ├── store/
 ├── constants/
 └── assets/
```

---

## ⚙️ Installation

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npx expo start
```

---

## 📦 Build APK

### Install EAS CLI

```bash
npm install -g eas-cli
```

### Login

```bash
eas login
```

### Configure build

```bash
eas build:configure
```

### Generate Android APK

```bash
eas build --platform android --profile preview
```

### Generate Production Build

```bash
eas build --platform all --profile production
```

---

## 🔐 Android Permission

Add this inside `app.json`:

```json
{
  "expo": {
    "android": {
      "permissions": [
        "ACTIVITY_RECOGNITION"
      ]
    }
  }
}
```

---

## 🚶 Real-Time Tracking

StrideX uses:

- `Pedometer.getStepCountAsync()`
- `Pedometer.watchStepCount()`

to provide:
- Initial daily steps
- Live walking updates

---

## 📊 Fitness Calculations

```txt
Calories = Steps × 0.04
Distance = Steps × 0.0008 km
Active Minutes = Steps / 100
```

---

## 🚀 Future Improvements

- Firebase Authentication
- Cloud Sync
- Background Tracking
- Push Notifications
- AI Fitness Coach
- Apple Health Integration
- Google Fit Integration

---

## 👨‍💻 Author

### Rutu Dave

XR Developer | React Native Developer | Software Developer

---

## ⭐ Support

If you like this project:
- Star the repository
- Share feedback
- Contribute improvements

---

# 🚀 StrideX

> Small steps every day lead to big results.
