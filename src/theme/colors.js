// My custom color palette for FitnessTrackerApp
// I picked a dark theme because workout apps usually feel more intense with dark backgrounds.
// The accent colors are per-category - each muscle group gets its own "vibe".

const colors = {
  // Main background - deep dark, not pure black (pure black is harsh on OLED)
  background: '#0f0f13',
  surface: '#1a1a24',        // slightly lighter for cards
  surfaceAlt: '#22222f',     // for pressed states / input fields

  // Text
  textPrimary: '#f0f0f5',
  textSecondary: '#8888aa',
  textMuted: '#55556a',

  // Accent - the main brand color (I went with electric violet)
  accent: '#7c5cbf',
  accentLight: '#a07de0',
  accentDark: '#5a3f99',

  // Each exercise category gets its own color
  // I named them by "muscle feel" not just muscle name
  categoryColors: {
    chest: '#e05c5c',      // red = power, pushing
    back: '#5c9ee0',       // blue = wide, pulling
    legs: '#e09a3c',       // orange = ground, strength
    shoulders: '#7aaee0',  // sky blue = overhead, reach
    arms: '#c25ce0',       // purple = pump
    core: '#50c878',       // green = stability, calm
    cardio: '#e05c8a',     // pink = heart rate, energy
    custom: '#888888',     // grey for user-added ones
  },

  // Streak fire colors
  streakLow: '#f4c542',    // yellow for 1-3 days
  streakMid: '#f47d20',    // orange for 4-6 days
  streakHigh: '#e03030',   // red for 7+ days

  // Status colors
  success: '#4cae4c',
  warning: '#e0a730',
  danger: '#e04040',

  // Border / divider
  border: '#2a2a3a',
};

export default colors;
