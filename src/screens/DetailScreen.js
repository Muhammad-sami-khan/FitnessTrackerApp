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
import colors from '../theme/colors';

const STORAGE_KEY_EXERCISES = 'fitness_tracker_app_exercises';
const STORAGE_KEY_STREAK = 'fitness_tracker_app_streak';
const STORAGE_KEY_LAST_WORKOUT = 'fitness_tracker_app_last_workout_date';

// Map category to a simple emoji (just a visual thing I added myself)
const categoryEmojis = {
  chest: '🫁', back: '🦅', legs: '🦵',
  shoulders: '🏔️', arms: '💪', core: '⚡',
  cardio: '❤️', custom: '⭐',
};

// Shows full details for a single exercise.
// The exerciseId is passed via route params from HomeScreen.
// When "Log It" is pressed, it saves the updated timesLogged and updates streak.

const DetailScreen = ({ route, navigation }) => {
  const { exerciseId } = route.params;
  const [exercise, setExercise] = useState(null);
  const [justLogged, setJustLogged] = useState(false);

  useEffect(() => {
    loadThisExercise();
  }, []);

  const loadThisExercise = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY_EXERCISES);
      if (!raw) return;
      const list = JSON.parse(raw);
      const found = list.find(ex => ex.id === exerciseId);
      setExercise(found || null);
    } catch (e) {
      console.log('Could not load exercise details:', e);
    }
  };

  // when user taps log - increment timesLogged and handle streak
  const handleLogExercise = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY_EXERCISES);
      const list = JSON.parse(raw);
      const updated = list.map(ex => {
        if (ex.id === exerciseId) {
          return { ...ex, timesLogged: ex.timesLogged + 1 };
        }
        return ex;
      });

      await AsyncStorage.setItem(STORAGE_KEY_EXERCISES, JSON.stringify(updated));

      // update streak logic
      const today = new Date().toDateString();
      const lastDay = await AsyncStorage.getItem(STORAGE_KEY_LAST_WORKOUT);
      const currentStreakStr = await AsyncStorage.getItem(STORAGE_KEY_STREAK);
      const currentStreak = currentStreakStr ? parseInt(currentStreakStr) : 0;

      if (lastDay !== today) {
        // new day - increment streak
        const newStreak = currentStreak + 1;
        await AsyncStorage.setItem(STORAGE_KEY_STREAK, String(newStreak));
        await AsyncStorage.setItem(STORAGE_KEY_LAST_WORKOUT, today);
      }
      // if same day, don't double count the streak

      setJustLogged(true);

      // figure out the updated exercise to re-render
      const fresh = updated.find(ex => ex.id === exerciseId);
      setExercise(fresh);

      // show a little success message
      setTimeout(() => setJustLogged(false), 2500);

    } catch (e) {
      Alert.alert('Oops', 'Something went wrong saving your log. Try again.');
      console.log('Log exercise error:', e);
    }
  };

  if (!exercise) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 60 }}>
          Loading...
        </Text>
      </SafeAreaView>
    );
  }

  const categoryColor = colors.categoryColors[exercise.category] || colors.categoryColors.custom;
  const emoji = categoryEmojis[exercise.category] || '💪';

  const getWorkoutLine = () => {
    if (exercise.duration) return `${exercise.sets} sets × ${exercise.duration} seconds`;
    return `${exercise.sets} sets × ${exercise.reps} reps`;
  };

  const getPumpText = () => {
    if (exercise.pumpLevel === 1) return 'Beginner friendly';
    if (exercise.pumpLevel === 2) return 'Moderate intensity';
    return '🔥 High intensity';
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Custom back button in header */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Big emoji + title banner */}
        <View style={[styles.heroBanner, { borderBottomColor: categoryColor }]}>
          <Text style={styles.heroEmoji}>{emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.heroCategory, { color: categoryColor }]}>
              {exercise.category.toUpperCase()}
            </Text>
            <Text style={styles.heroName}>{exercise.name}</Text>
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: categoryColor }]}>{exercise.sets}</Text>
            <Text style={styles.statLabel}>Sets</Text>
          </View>
          <View style={[styles.statBox, styles.statBoxBordered]}>
            <Text style={[styles.statValue, { color: categoryColor }]}>
              {exercise.reps || `${exercise.duration}s`}
            </Text>
            <Text style={styles.statLabel}>{exercise.reps ? 'Reps' : 'Duration'}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: categoryColor }]}>
              {'●'.repeat(exercise.pumpLevel) + '○'.repeat(3 - exercise.pumpLevel)}
            </Text>
            <Text style={styles.statLabel}>Pump Level</Text>
          </View>
        </View>

        {/* Pump level explainer */}
        <Text style={[styles.pumpLevelText, { color: categoryColor }]}>
          {getPumpText()}
        </Text>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About this exercise</Text>
          <Text style={styles.descText}>{exercise.desc}</Text>
        </View>

        {/* Tip box */}
        <View style={[styles.tipBox, { borderColor: categoryColor + '55' }]}>
          <Text style={[styles.tipTitle, { color: categoryColor }]}>💡 Coach Tip</Text>
          <Text style={styles.tipText}>{exercise.tips}</Text>
        </View>

        {/* Equipment needed */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Equipment</Text>
          <Text style={styles.descText}>
            {exercise.equipment === 'none' ? '✅ No equipment needed' : `🏋️ ${exercise.equipment}`}
          </Text>
        </View>

        {/* Times logged */}
        {exercise.timesLogged > 0 && (
          <Text style={styles.loggedInfo}>
            You've done this {exercise.timesLogged} time{exercise.timesLogged !== 1 ? 's' : ''}!
            {exercise.timesLogged >= 3 ? ' ⚡ Pro status unlocked' : ''}
          </Text>
        )}

        {/* Success flash message */}
        {justLogged && (
          <View style={styles.successFlash}>
            <Text style={styles.successFlashText}>✅ Exercise logged! Keep it up!</Text>
          </View>
        )}

        {/* Log It button */}
        <TouchableOpacity
          style={[styles.logBtn, { backgroundColor: categoryColor }]}
          onPress={handleLogExercise}
          activeOpacity={0.8}
        >
          <Text style={styles.logBtnText}>
            {justLogged ? '✓ Logged!' : 'Log This Exercise'}
          </Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backBtn: {
    alignSelf: 'flex-start',
  },
  backBtnText: {
    color: colors.accentLight,
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  heroBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 20,
    borderBottomWidth: 2,
    marginBottom: 20,
  },
  heroEmoji: {
    fontSize: 52,
  },
  heroCategory: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  heroName: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 8,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  statBoxBordered: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    color: colors.textMuted,
    fontSize: 11,
    letterSpacing: 0.5,
  },
  pumpLevelText: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  descText: {
    color: colors.textPrimary,
    fontSize: 15,
    lineHeight: 23,
  },
  tipBox: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    marginBottom: 20,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
  },
  tipText: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  loggedInfo: {
    color: colors.success,
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 12,
  },
  successFlash: {
    backgroundColor: colors.success + '22',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  successFlashText: {
    color: colors.success,
    fontWeight: '600',
    fontSize: 14,
  },
  logBtn: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  logBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});

export default DetailScreen;
