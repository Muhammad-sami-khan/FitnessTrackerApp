import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import palette from '../theme/colors';

const ConsistencyBadge = ({ streakDays }) => {
  const resolveFlameClr = () => {
    if (streakDays >= 7) return palette.fireStrong;
    if (streakDays >= 4) return palette.fireMid;
    return palette.fireWeak;
  };

  const resolveIcon = () => {
    if (streakDays >= 7) return '🔥🔥';
    if (streakDays >= 4) return '🔥';
    return '✨';
  };

  const clr = resolveFlameClr();

  return (
    <View style={[sheet.pill, { borderColor: clr }]}>
      <Text style={sheet.icon}>{resolveIcon()}</Text>
      <View>
        <Text style={[sheet.count, { color: clr }]}>{streakDays}</Text>
        <Text style={sheet.caption}>day streak</Text>
      </View>
    </View>
  );
};

const sheet = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    backgroundColor: palette.card,
  },
  icon: {
    fontSize: 22,
  },
  count: {
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 22,
  },
  caption: {
    fontSize: 11,
    color: palette.textDim,
    letterSpacing: 0.5,
  },
});

export default ConsistencyBadge;
