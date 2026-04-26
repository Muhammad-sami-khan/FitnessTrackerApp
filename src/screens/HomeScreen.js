import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

import ExerciseCard from '../components/ExerciseCard';
import StreakBadge from '../components/StreakBadge';
import QuoteBox from '../components/QuoteBox';
import defaultExercises from '../data/defaultExercises';
import colors from '../theme/colors';

// Keys for AsyncStorage - keeping them as constants so I don't typo them
const STORAGE_KEY_EXERCISES = 'fitness_tracker_app_exercises';
const STORAGE_KEY_STREAK = 'fitness_tracker_app_streak';
const STORAGE_KEY_LAST_WORKOUT = 'fitness_tracker_app_last_workout_date';

// The list of category filter buttons at the top
// 'all' is a special one that shows everything
const filterTabs = ['all', 'chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'cardio', 'custom'];

const HomeScreen = ({ navigation }) => {
  const [allExercises, setAllExercises] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [streakCount, setStreakCount] = useState(0);

  // load saved exercises from storage (or use defaults on first launch)
  const loadExercises = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY_EXERCISES);
      if (saved !== null) {
        setAllExercises(JSON.parse(saved));
      } else {
        // first time opening the app - save defaults and use them
        await AsyncStorage.setItem(STORAGE_KEY_EXERCISES, JSON.stringify(defaultExercises));
        setAllExercises(defaultExercises);
      }
    } catch (e) {
      console.log('Problem loading exercises:', e);
      setAllExercises(defaultExercises);
    }
  };

  const loadStreak = async () => {
    try {
      const savedStreak = await AsyncStorage.getItem(STORAGE_KEY_STREAK);
      const lastWorkoutDate = await AsyncStorage.getItem(STORAGE_KEY_LAST_WORKOUT);

      if (!savedStreak) {
        setStreakCount(0);
        return;
      }

      // check if the user worked out yesterday to keep streak alive
      // if more than 1 day ago, reset the streak
      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();

      if (lastWorkoutDate === today || lastWorkoutDate === yesterday) {
        setStreakCount(parseInt(savedStreak));
      } else {
        // streak broke - reset it
        await AsyncStorage.setItem(STORAGE_KEY_STREAK, '0');
        setStreakCount(0);
      }
    } catch (e) {
      console.log('Streak load error:', e);
    }
  };

  // useFocusEffect runs every time this screen comes into focus (not just mount)
  // This is important - if user adds an exercise and comes back, we want fresh data
  useFocusEffect(
    useCallback(() => {
      loadExercises();
      loadStreak();
    }, [])
  );

  // filter the exercise list based on the active tab
  const filteredList = activeFilter === 'all'
    ? allExercises
    : allExercises.filter(ex => ex.category === activeFilter);

  const goToDetail = (exercise) => {
    navigation.navigate('ExerciseDetail', { exerciseId: exercise.id });
  };

  const goToAddForm = () => {
    navigation.navigate('AddExercise');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Fixed header with title and streak */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appTitle}>FitnessTrackerApp 💪</Text>
          <Text style={styles.headerSub}>Let's get moving</Text>
        </View>
        <StreakBadge streakDays={streakCount} />
      </View>

      <ScrollView
        style={styles.scrollArea}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Quote section */}
        <QuoteBox />

        {/* Category filter tabs */}
        <Text style={styles.sectionHeading}>Exercises</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabScroll}
          contentContainerStyle={styles.tabRow}
        >
          {filterTabs.map((tab) => {
            const isActive = tab === activeFilter;
            const tabColor = tab === 'all' ? colors.accent : (colors.categoryColors[tab] || colors.accent);
            return (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.filterTab,
                  isActive && { backgroundColor: tabColor + '33', borderColor: tabColor }
                ]}
                onPress={() => setActiveFilter(tab)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.filterTabText,
                  isActive && { color: tabColor, fontWeight: '700' }
                ]}>
                  {tab === 'all' ? 'All' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Exercise list */}
        {filteredList.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🤔</Text>
            <Text style={styles.emptyText}>Nothing here yet.</Text>
            <Text style={styles.emptySubText}>Add a custom exercise below!</Text>
          </View>
        ) : (
          filteredList.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              onPress={() => goToDetail(exercise)}
            />
          ))
        )}

        {/* Bottom padding so FAB doesn't overlap last card */}
        <View style={{ height: 90 }} />
      </ScrollView>

      {/* Floating add button */}
      <TouchableOpacity style={styles.fab} onPress={goToAddForm} activeOpacity={0.85}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  appTitle: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
  },
  headerSub: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionHeading: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 12,
  },
  tabScroll: {
    marginHorizontal: -20,
    marginBottom: 16,
  },
  tabRow: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  filterTabText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  emptySubText: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.accent,
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  fabText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 32,
  },
});

export default HomeScreen;
