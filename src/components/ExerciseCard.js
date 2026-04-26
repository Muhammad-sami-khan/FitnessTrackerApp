import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../theme/colors';

// A single exercise card shown in the home screen list.
// The left border color is based on the exercise category (defined in colors.js).
// The pump level shows as filled/empty dots (like a star rating but with circles).
// If the user has done this exercise 3+ times, a small badge appears.

const ExerciseCard = ({ exercise, onPress }) => {
  // get the right color for this exercise's category
  const categoryAccent = colors.categoryColors[exercise.category] || colors.categoryColors.custom;

  // build the pump level dots (max 3)
  const renderPumpDots = () => {
    return [1, 2, 3].map((dot) => (
      <View
        key={dot}
        style={[
          styles.pumpDot,
          {
            backgroundColor: dot <= exercise.pumpLevel
              ? categoryAccent
              : colors.surfaceAlt,
          },
        ]}
      />
    ));
  };

  // how to display the reps or duration info
  const getWorkoutSummary = () => {
    if (exercise.duration) {
      return `${exercise.sets} sets × ${exercise.duration}s`;
    }
    return `${exercise.sets} sets × ${exercise.reps} reps`;
  };

  const isBadgeWorthy = exercise.timesLogged >= 3;

  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: categoryAccent }]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      {/* top row: name + badge */}
      <View style={styles.topRow}>
        <Text style={styles.exerciseName} numberOfLines={1}>
          {exercise.name}
        </Text>
        {isBadgeWorthy && (
          <View style={[styles.proLabel, { backgroundColor: categoryAccent + '33' }]}>
            <Text style={[styles.proLabelText, { color: categoryAccent }]}>
              ⚡ Pro
            </Text>
          </View>
        )}
      </View>

      {/* middle row: category tag + equipment */}
      <View style={styles.midRow}>
        <Text style={[styles.categoryTag, { color: categoryAccent }]}>
          {exercise.category.toUpperCase()}
        </Text>
        {exercise.equipment !== 'none' && (
          <Text style={styles.equipmentText}>🏋 {exercise.equipment}</Text>
        )}
      </View>

      {/* bottom row: workout summary + pump dots */}
      <View style={styles.bottomRow}>
        <Text style={styles.workoutSummary}>{getWorkoutSummary()}</Text>
        <View style={styles.pumpRow}>
          <Text style={styles.pumpLabel}>Pump  </Text>
          {renderPumpDots()}
        </View>
      </View>

      {/* small log count if user has done it before */}
      {exercise.timesLogged > 0 && (
        <Text style={styles.loggedCount}>
          ✓ Done {exercise.timesLogged}×
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    // subtle shadow for depth
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  exerciseName: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
  },
  proLabel: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 8,
  },
  proLabelText: {
    fontSize: 11,
    fontWeight: '700',
  },
  midRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  categoryTag: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  equipmentText: {
    color: colors.textMuted,
    fontSize: 11,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  workoutSummary: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  pumpRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pumpLabel: {
    color: colors.textMuted,
    fontSize: 11,
  },
  pumpDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginLeft: 4,
  },
  loggedCount: {
    color: colors.success,
    fontSize: 11,
    marginTop: 8,
  },
});

export default ExerciseCard;
