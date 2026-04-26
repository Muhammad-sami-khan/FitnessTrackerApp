import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import palette from '../theme/colors';

const MoveCard = ({ exercise, onPress }) => {
  const accentClr = palette.groupColors[exercise.category] ?? palette.groupColors.custom;
  const isVeteran = exercise.timesLogged >= 3;

  const buildIntensityDots = () =>
    [1, 2, 3].map((n) => (
      <View
        key={n}
        style={[
          sheet.intensityDot,
          { backgroundColor: n <= exercise.pumpLevel ? accentClr : palette.cardAlt },
        ]}
      />
    ));

  const formatVolume = () => {
    if (exercise.duration) return `${exercise.sets} sets · ${exercise.duration}s`;
    return `${exercise.sets} sets · ${exercise.reps} reps`;
  };

  return (
    <TouchableOpacity
      style={[sheet.wrapper, { borderLeftColor: accentClr }]}
      onPress={onPress}
      activeOpacity={0.72}
    >
      <View style={sheet.headerRow}>
        <Text style={sheet.moveName} numberOfLines={1}>
          {exercise.name}
        </Text>
        {isVeteran && (
          <View style={[sheet.vetTag, { backgroundColor: accentClr + '2e' }]}>
            <Text style={[sheet.vetTagText, { color: accentClr }]}>⚡ Pro</Text>
          </View>
        )}
      </View>

      <View style={sheet.metaRow}>
        <Text style={[sheet.groupLabel, { color: accentClr }]}>
          {exercise.category.toUpperCase()}
        </Text>
        {exercise.equipment !== 'none' && (
          <Text style={sheet.gearText}>🏋 {exercise.equipment}</Text>
        )}
      </View>

      <View style={sheet.footerRow}>
        <Text style={sheet.volumeText}>{formatVolume()}</Text>
        <View style={sheet.dotRow}>
          <Text style={sheet.dotLabel}>Pump  </Text>
          {buildIntensityDots()}
        </View>
      </View>

      {exercise.timesLogged > 0 && (
        <Text style={sheet.completionNote}>✓ Done {exercise.timesLogged}×</Text>
      )}
    </TouchableOpacity>
  );
};

const sheet = StyleSheet.create({
  wrapper: {
    backgroundColor: palette.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOpacity: 0.28,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  moveName: {
    color: palette.textBright,
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
  },
  vetTag: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 8,
  },
  vetTagText: {
    fontSize: 11,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  groupLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  gearText: {
    color: palette.textFaint,
    fontSize: 11,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  volumeText: {
    color: palette.textDim,
    fontSize: 13,
  },
  dotRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dotLabel: {
    color: palette.textFaint,
    fontSize: 11,
  },
  intensityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginLeft: 4,
  },
  completionNote: {
    color: palette.ok,
    fontSize: 11,
    marginTop: 8,
  },
});

export default MoveCard;
