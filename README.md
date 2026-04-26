# FitnessTrackerApp

A mobile fitness tracking application developed using **React Native (Expo)**.

---

## Overview

FitTrack is designed to help you browse workout routines, read form instructions, log your sessions, and maintain a daily consistency streak. Users can also define their own custom exercises and track them alongside the default ones.

The application is structured into three primary views:

| View | Purpose |
|---|---|
| **Dashboard** | Displays all available exercises with muscle-group filters, a dynamic consistency streak counter, and a daily motivational quote. |
| **Move Detail** | Provides comprehensive information about a specific exercise and allows you to mark it as completed. |
| **Create Move** | A form to generate custom exercises and add them to your tracking list. |

---

## Custom Features

- **Consistency Badge** — Monitors your consecutive active days. The fire emoji and border color adapt based on your streak length (yellow → orange → red).
- **Intensity Rating** — Replaces generic difficulty text with visual dots (1-3) colored according to the muscle group's specific theme.
- **⚡ Pro Status** — An automatic badge earned after completing and logging a specific exercise 3 or more times.
- **Daily Fuel** — Retrieves random inspirational quotes from `zenquotes.io` on startup, with built-in fallback options if the network is unavailable.
- **Muscle Group Palette** — Every category (e.g., chest, back, legs) is assigned a unique accent color applied to cards, buttons, and badges.
- **Flexible Tracking** — The creation form accommodates both repetition-based and time-based (duration) exercises.

---

## Installation & Setup

```bash
# 1. Install required packages
npm install

# 2. Launch the Expo development server
npm start

# 3. Open with Expo Go on your physical device via QR code
#    OR use 'a' for Android emulator, 'i' for iOS simulator
```

### Prerequisites
- Node.js version 18 or higher
- Expo CLI (`npm install -g expo-cli`)
- Expo Go installed on your smartphone (available on Play Store / App Store)

---

## Architecture & Layout

```
FitTrack/
├── App.js                          ← Global navigation routing (Stack)
├── app.json                        ← Expo application configuration
├── package.json
├── babel.config.js
│
└── src/
    ├── screens/
    │   ├── HomeScreen.js           ← Main dashboard, filters, streak, quotes
    │   ├── DetailScreen.js         ← Detailed move info + logging action
    │   └── AddExerciseScreen.js    ← Custom exercise input form
    │
    ├── components/
    │   ├── ExerciseCard.js         ← Reusable UI card with intensity dots
    │   ├── StreakBadge.js          ← Dynamic streak counter badge
    │   └── QuoteBox.js             ← Quote fetcher with offline fallbacks
    │
    ├── data/
    │   └── defaultExercises.js     ← Pre-loaded starter movements
    │
    └── theme/
        └── colors.js               ← Centralized dark-mode color tokens
```

---

## Dependencies

| Package | Usage |
|---|---|
| `@react-navigation/native` / `stack` | Screen transitions and routing |
| `@react-native-async-storage/async-storage` | Local device persistence for exercises and streaks |
| `expo-status-bar` | Management of device status bar theme |

---

## Local Storage Mechanism

The application relies entirely on **AsyncStorage** for data persistence, requiring no backend or authentication. Upon initial load, it populates the database using `defaultExercises.js`. Subsequent updates are read from and written to local storage.

Active storage keys:
- `fta_user_moves_v1` — Contains the complete list of exercises (defaults + user-created).
- `fta_streak_count_v1` — Holds the current consecutive day count.
- `fta_last_session_date_v1` — Records the date of the last logged session to manage streak logic.

---

## Future Enhancements

- Image upload support for custom user exercises.
- A historical calendar view to visualize past workout sessions.
- Database migration to SQLite for better performance with large datasets.
- Local push notifications to encourage daily engagement.

---

## Development Notes

Constructed with Expo SDK 51 and validated on Android devices using Expo Go. The daily quote widget requires an active internet connection but gracefully falls back to local data if offline.
