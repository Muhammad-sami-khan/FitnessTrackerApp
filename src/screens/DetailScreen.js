import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import palette from '../theme/colors';

const MOVES_KEY = 'fta_user_moves_v1';
const STREAK_KEY = 'fta_streak_count_v1';
const LAST_SESSION_KEY = 'fta_last_session_date_v1';

const groupIconMap = {
  chest: '🫁',
  back: '🦅',
  legs: '🦵',
  shoulders: '🏔️',
  arms: '💪',
  core: '⚡',
  cardio: '❤️',
  custom: '⭐',
};

const MoveDetailScreen = ({ route, navigation }) => {
  const { exerciseId } = route.params;
  const [currentMove, setCurrentMove] = useState(null);
  const [sessionLogged, setSessionLogged] = useState(false);

  useEffect(() => { loadMoveById(); }, []);

  const loadMoveById = async () => {
    try {
      const raw = await AsyncStorage.getItem(MOVES_KEY);
      if (!raw) return;
      const allMoves = JSON.parse(raw);
      const target = allMoves.find((m) => m.id === exerciseId);
      setCurrentMove(target ?? null);
    } catch (err) {
      console.warn('loadMoveById error:', err);
    }
  };

  const recordSession = async () => {
    try {
      const raw = await AsyncStorage.getItem(MOVES_KEY);
      const allMoves = JSON.parse(raw);
      const refreshed = allMoves.map((m) =>
        m.id === exerciseId ? { ...m, timesLogged: m.timesLogged + 1 } : m
      );
      await AsyncStorage.setItem(MOVES_KEY, JSON.stringify(refreshed));

      const todayStr = new Date().toDateString();
      const prevSession = await AsyncStorage.getItem(LAST_SESSION_KEY);
      const prevStreakRaw = await AsyncStorage.getItem(STREAK_KEY);
      const prevStreak = prevStreakRaw ? parseInt(prevStreakRaw, 10) : 0;

      if (prevSession !== todayStr) {
        await AsyncStorage.setItem(STREAK_KEY, String(prevStreak + 1));
        await AsyncStorage.setItem(LAST_SESSION_KEY, todayStr);
      }

      setSessionLogged(true);
      const updatedMove = refreshed.find((m) => m.id === exerciseId);
      setCurrentMove(updatedMove);
      setTimeout(() => setSessionLogged(false), 2500);
    } catch (err) {
      Alert.alert('Error', 'Could not record this session. Try again.');
      console.warn('recordSession error:', err);
    }
  };

  if (!currentMove) {
    return (
      <SafeAreaView style={sheet.root}>
        <Text style={{ color: palette.textDim, textAlign: 'center', marginTop: 60 }}>
          Loading...
        </Text>
      </SafeAreaView>
    );
  }

  const accentClr = palette.groupColors[currentMove.category] ?? palette.groupColors.custom;
  const groupIcon = groupIconMap[currentMove.category] ?? '💪';

  const formatSetsLine = () => {
    if (currentMove.duration) return `${currentMove.sets} sets × ${currentMove.duration} sec`;
    return `${currentMove.sets} sets × ${currentMove.reps} reps`;
  };

  const intensityLabel = () => {
    switch (currentMove.pumpLevel) {
      case 1: return 'Entry-level friendly';
      case 2: return 'Intermediate challenge';
      default: return '🔥 Advanced — push through';
    }
  };

  return (
    <SafeAreaView style={sheet.root}>
      <View style={sheet.navBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={sheet.backLink}>← Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={sheet.content} showsVerticalScrollIndicator={false}>

        <View style={[sheet.banner, { borderBottomColor: accentClr }]}>
          <Text style={sheet.bannerIcon}>{groupIcon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[sheet.categoryLabel, { color: accentClr }]}>
              {currentMove.category.toUpperCase()}
            </Text>
            <Text style={sheet.moveName}>{currentMove.name}</Text>
          </View>
        </View>

        <View style={sheet.statsPanel}>
          <View style={sheet.statCell}>
            <Text style={[sheet.statNum, { color: accentClr }]}>{currentMove.sets}</Text>
            <Text style={sheet.statCaption}>Sets</Text>
          </View>
          <View style={[sheet.statCell, sheet.statCellMiddle]}>
            <Text style={[sheet.statNum, { color: accentClr }]}>
              {currentMove.reps ?? `${currentMove.duration}s`}
            </Text>
            <Text style={sheet.statCaption}>{currentMove.reps ? 'Reps' : 'Duration'}</Text>
          </View>
          <View style={sheet.statCell}>
            <Text style={[sheet.statNum, { color: accentClr }]}>
              {'●'.repeat(currentMove.pumpLevel)}{'○'.repeat(3 - currentMove.pumpLevel)}
            </Text>
            <Text style={sheet.statCaption}>Intensity</Text>
          </View>
        </View>

        <Text style={[sheet.intensityTag, { color: accentClr }]}>{intensityLabel()}</Text>

        <View style={sheet.infoBlock}>
          <Text style={sheet.infoHeading}>How to do it</Text>
          <Text style={sheet.infoBody}>{currentMove.desc}</Text>
        </View>

        <View style={[sheet.tipPanel, { borderColor: accentClr + '55' }]}>
          <Text style={[sheet.tipHeading, { color: accentClr }]}>💡 Trainer Note</Text>
          <Text style={sheet.tipBody}>{currentMove.tips}</Text>
        </View>

        <View style={sheet.infoBlock}>
          <Text style={sheet.infoHeading}>Gear Required</Text>
          <Text style={sheet.infoBody}>
            {currentMove.equipment === 'none'
              ? '✅ No equipment needed'
              : `🏋️ ${currentMove.equipment}`}
          </Text>
        </View>

        {currentMove.timesLogged > 0 && (
          <Text style={sheet.logHistory}>
            Completed {currentMove.timesLogged} time{currentMove.timesLogged !== 1 ? 's' : ''}
            {currentMove.timesLogged >= 3 ? ' — ⚡ Pro status earned!' : ''}
          </Text>
        )}

        {sessionLogged && (
          <View style={sheet.flashBanner}>
            <Text style={sheet.flashText}>✅ Session logged — great work!</Text>
          </View>
        )}

        <TouchableOpacity
          style={[sheet.logButton, { backgroundColor: accentClr }]}
          onPress={recordSession}
          activeOpacity={0.8}
        >
          <Text style={sheet.logButtonText}>
            {sessionLogged ? '✓ Logged!' : 'Mark as Done'}
          </Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const sheet = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.bg },
  navBar: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backLink: {
    color: palette.brandSoft,
    fontSize: 16,
    fontWeight: '600',
    alignSelf: 'flex-start',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 20,
    borderBottomWidth: 2,
    marginBottom: 20,
  },
  bannerIcon: { fontSize: 52 },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  moveName: {
    color: palette.textBright,
    fontSize: 26,
    fontWeight: '800',
  },
  statsPanel: {
    flexDirection: 'row',
    backgroundColor: palette.card,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 8,
  },
  statCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  statCellMiddle: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: palette.divider,
  },
  statNum: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  statCaption: {
    color: palette.textFaint,
    fontSize: 11,
    letterSpacing: 0.5,
  },
  intensityTag: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoBlock: { marginBottom: 20 },
  infoHeading: {
    color: palette.textDim,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  infoBody: {
    color: palette.textBright,
    fontSize: 15,
    lineHeight: 23,
  },
  tipPanel: {
    backgroundColor: palette.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    marginBottom: 20,
  },
  tipHeading: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
  },
  tipBody: {
    color: palette.textDim,
    fontSize: 14,
    lineHeight: 21,
  },
  logHistory: {
    color: palette.ok,
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 12,
  },
  flashBanner: {
    backgroundColor: palette.ok + '22',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  flashText: {
    color: palette.ok,
    fontWeight: '600',
    fontSize: 14,
  },
  logButton: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  logButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});

export default MoveDetailScreen;
