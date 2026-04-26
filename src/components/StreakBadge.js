import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

// Shows the user's current workout streak as a fire emoji + days
// The flame color changes based on streak length - this was my own idea
// to make it feel more rewarding the longer you go

const StreakBadge = ({ streakDays }) => {
  // figure out which color the flame should be
  const getFlameColor = () => {
    if (streakDays >= 7) return colors.streakHigh;   // full red flame - beast mode
    if (streakDays >= 4) return colors.streakMid;    // orange - getting serious
    return colors.streakLow;                          // yellow - just starting out
  };

  // pick the right emoji based on streak size too
  const getFlameEmoji = () => {
    if (streakDays >= 7) return '🔥🔥';
    if (streakDays >= 4) return '🔥';
    return '✨';   // not quite a flame yet but still encouraging
  };

  const flameColor = getFlameColor();

  return (
    <View style={[styles.container, { borderColor: flameColor }]}>
      <Text style={styles.emoji}>{getFlameEmoji()}</Text>
      <View>
        <Text style={[styles.dayCount, { color: flameColor }]}>
          {streakDays}
        </Text>
        <Text style={styles.label}>day streak</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    backgroundColor: colors.surface,
  },
  emoji: {
    fontSize: 22,
  },
  dayCount: {
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 22,
  },
  label: {
    fontSize: 11,
    color: colors.textSecondary,
    letterSpacing: 0.5,
  },
});

export default StreakBadge;
