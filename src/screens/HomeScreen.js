import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

import MoveCard from '../components/ExerciseCard';
import ConsistencyBadge from '../components/StreakBadge';
import MotivationCard from '../components/QuoteBox';
import starterMoves from '../data/defaultExercises';
import palette from '../theme/colors';

const MOVES_KEY = 'fta_user_moves_v1';
const STREAK_KEY = 'fta_streak_count_v1';
const LAST_SESSION_KEY = 'fta_last_session_date_v1';

const MUSCLE_GROUPS = ['all', 'chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'cardio', 'custom'];

const DashboardScreen = ({ navigation }) => {
  const [moveList, setMoveList] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [currentStreak, setCurrentStreak] = useState(0);

  const fetchMoves = async () => {
    try {
      const stored = await AsyncStorage.getItem(MOVES_KEY);
      if (stored) {
        setMoveList(JSON.parse(stored));
      } else {
        await AsyncStorage.setItem(MOVES_KEY, JSON.stringify(starterMoves));
        setMoveList(starterMoves);
      }
    } catch (err) {
      console.warn('fetchMoves failed:', err);
      setMoveList(starterMoves);
    }
  };

  const fetchStreak = async () => {
    try {
      const savedCount = await AsyncStorage.getItem(STREAK_KEY);
      const lastSession = await AsyncStorage.getItem(LAST_SESSION_KEY);
      if (!savedCount) { setCurrentStreak(0); return; }

      const todayStr = new Date().toDateString();
      const yestStr = new Date(Date.now() - 86400000).toDateString();
      const streakAlive = lastSession === todayStr || lastSession === yestStr;

      if (streakAlive) {
        setCurrentStreak(parseInt(savedCount, 10));
      } else {
        await AsyncStorage.setItem(STREAK_KEY, '0');
        setCurrentStreak(0);
      }
    } catch (err) {
      console.warn('fetchStreak failed:', err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchMoves();
      fetchStreak();
    }, [])
  );

  const visibleMoves = selectedGroup === 'all'
    ? moveList
    : moveList.filter((m) => m.category === selectedGroup);

  const openMoveDetail = (move) => navigation.navigate('ExerciseDetail', { exerciseId: move.id });
  const openAddForm = () => navigation.navigate('AddExercise');

  return (
    <SafeAreaView style={sheet.root}>
      <StatusBar barStyle="light-content" backgroundColor={palette.bg} />

      <View style={sheet.topBar}>
        <View>
          <Text style={sheet.brandTitle}>FitTrack 💪</Text>
          <Text style={sheet.brandSub}>Time to get moving</Text>
        </View>
        <ConsistencyBadge streakDays={currentStreak} />
      </View>

      <ScrollView
        style={sheet.body}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={sheet.bodyInner}
      >
        <MotivationCard />

        <Text style={sheet.sectionTitle}>My Exercises</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={sheet.chipScroll}
          contentContainerStyle={sheet.chipRow}
        >
          {MUSCLE_GROUPS.map((grp) => {
            const active = grp === selectedGroup;
            const chipClr = grp === 'all' ? palette.brand : (palette.groupColors[grp] ?? palette.brand);
            return (
              <TouchableOpacity
                key={grp}
                style={[
                  sheet.chip,
                  active && { backgroundColor: chipClr + '30', borderColor: chipClr },
                ]}
                onPress={() => setSelectedGroup(grp)}
                activeOpacity={0.7}
              >
                <Text style={[sheet.chipText, active && { color: chipClr, fontWeight: '700' }]}>
                  {grp === 'all' ? 'All' : grp[0].toUpperCase() + grp.slice(1)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {visibleMoves.length === 0 ? (
          <View style={sheet.emptyBox}>
            <Text style={sheet.emptyIcon}>🤔</Text>
            <Text style={sheet.emptyHeading}>Nothing here yet</Text>
            <Text style={sheet.emptyHint}>Tap + to add your first move!</Text>
          </View>
        ) : (
          visibleMoves.map((move) => (
            <MoveCard
              key={move.id}
              exercise={move}
              onPress={() => openMoveDetail(move)}
            />
          ))
        )}

        <View style={{ height: 90 }} />
      </ScrollView>

      <TouchableOpacity style={sheet.addBtn} onPress={openAddForm} activeOpacity={0.85}>
        <Text style={sheet.addBtnText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const sheet = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.bg,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.divider,
  },
  brandTitle: {
    color: palette.textBright,
    fontSize: 24,
    fontWeight: '800',
  },
  brandSub: {
    color: palette.textFaint,
    fontSize: 13,
    marginTop: 2,
  },
  body: { flex: 1 },
  bodyInner: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionTitle: {
    color: palette.textBright,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 12,
  },
  chipScroll: {
    marginHorizontal: -20,
    marginBottom: 16,
  },
  chipRow: {
    paddingHorizontal: 20,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: palette.divider,
    backgroundColor: palette.card,
  },
  chipText: {
    color: palette.textDim,
    fontSize: 13,
  },
  emptyBox: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyIcon: { fontSize: 40, marginBottom: 10 },
  emptyHeading: {
    color: palette.textDim,
    fontSize: 16,
    fontWeight: '600',
  },
  emptyHint: {
    color: palette.textFaint,
    fontSize: 13,
    marginTop: 4,
  },
  addBtn: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: palette.brand,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: palette.brand,
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 32,
  },
});

export default DashboardScreen;
