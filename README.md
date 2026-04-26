# FitnessTrackerApp

A personal fitness tracker app built with **Expo React Native** as a university assignment project.

---

## What it does

FitQuest lets you browse exercises, read how to do them properly, log your workouts, and track a daily streak. You can also add your own custom exercises to the list.

The app has three main screens:

| Screen | What it does |
|---|---|
| **Home** | Lists all exercises with category filters and shows a motivational quote + streak counter |
| **Exercise Detail** | Shows full info about one exercise, lets you log it as done |
| **Add Exercise** | Form to add a custom exercise to your personal list |

---

## Features I added myself

- **Streak Flame** — tracks how many consecutive days you've worked out. The flame emoji and color change based on streak length (yellow → orange → red).
- **Pump Level** — instead of a generic "difficulty" label, exercises show 1-3 dots with the category color.
- **⚡ Pro Badge** — automatically appears on an exercise card once you've logged it 3+ times.
- **Motivational Quotes** — fetches from `zenquotes.io` on load, with offline fallback quotes if there's no internet.
- **Category Color System** — each muscle category (chest, back, legs, etc.) has its own accent color used throughout the cards and detail screen.
- **Reps or Duration Toggle** — the add form supports both reps-based and time-based exercises.

---

## How to run it

```bash
# 1. Install dependencies
npm install

# 2. Start the Expo dev server
npm start

# 3. Scan the QR code with Expo Go on your phone
#    OR press 'a' for Android emulator, 'i' for iOS simulator
```

### Requirements
- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone (from Play Store / App Store)

---

## Project structure

```
FitQuest/
├── App.js                          ← navigation setup (Stack Navigator)
├── app.json                        ← Expo config (name, icon, splash)
├── package.json
├── babel.config.js
│
└── src/
    ├── screens/
    │   ├── HomeScreen.js           ← exercise list, filters, streak, quote
    │   ├── DetailScreen.js         ← exercise info + log button
    │   └── AddExerciseScreen.js    ← custom exercise form
    │
    ├── components/
    │   ├── ExerciseCard.js         ← reusable card with pump dots + pro badge
    │   ├── StreakBadge.js          ← flame counter that changes color
    │   └── QuoteBox.js             ← API quote fetcher with fallback
    │
    ├── data/
    │   └── defaultExercises.js     ← 8 starter exercises loaded on first launch
    │
    └── theme/
        └── colors.js               ← all colors in one place (dark theme)
```

---

## Libraries used

| Library | Why |
|---|---|
| `@react-navigation/native` + `@react-navigation/stack` | Screen-to-screen navigation |
| `@react-native-async-storage/async-storage` | Saving exercises and streak locally on device |
| `expo-linear-gradient` | (Available for gradient UI if needed) |
| `expo-status-bar` | Control status bar appearance |

---

## Data persistence

The app uses **AsyncStorage** to save data on the device. No backend or login needed. On first launch, it loads the default exercises from `defaultExercises.js`. After that, all changes are saved and loaded from storage.

Three storage keys are used:
- `fitquest_exercises` — the full exercise list (including any custom ones)
- `fitquest_streak` — the current streak count  
- `fitquest_last_workout_date` — used to determine whether the streak continues or resets

---

## Known limitations / future ideas

- Could add an image picker so custom exercises have a photo
- Stats/history screen showing which exercises were done on which day
- Could replace AsyncStorage with SQLite for larger datasets
- Push notification reminder for the daily workout

---

## Assignment notes

Built with Expo SDK 51. Tested on Android via Expo Go. The motivational quote feature requires an internet connection; it falls back to hardcoded quotes offline.
