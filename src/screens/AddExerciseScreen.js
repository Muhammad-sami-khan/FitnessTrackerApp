import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colors from '../theme/colors';

const STORAGE_KEY_EXERCISES = 'fitness_tracker_app_exercises';

const categoryOptions = ['chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'cardio', 'custom'];

// Simple unique ID generator - not using uuid library to keep deps minimal
const makeId = () => 'custom_' + Date.now().toString(36);

// Form screen to add a custom exercise.
// I kept the form simple - just the fields that actually matter.
// Validation checks run before saving so garbage data doesn't sneak in.

const AddExerciseScreen = ({ navigation }) => {
  const [exerciseName, setExerciseName] = useState('');
  const [chosenCategory, setChosenCategory] = useState('custom');
  const [setsInput, setSetsInput] = useState('3');
  const [repsInput, setRepsInput] = useState('');
  const [durationInput, setDurationInput] = useState('');
  const [repOrTime, setRepOrTime] = useState('reps');   // toggle between reps vs duration
  const [descInput, setDescInput] = useState('');
  const [tipsInput, setTipsInput] = useState('');
  const [equipInput, setEquipInput] = useState('');
  const [chosenPumpLevel, setChosenPumpLevel] = useState(1);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const validateForm = () => {
    const errors = {};

    if (!exerciseName.trim()) {
      errors.name = 'Give your exercise a name';
    }
    if (!setsInput || isNaN(setsInput) || parseInt(setsInput) < 1) {
      errors.sets = 'Enter a valid number of sets';
    }
    if (repOrTime === 'reps' && !repsInput.trim()) {
      errors.reps = 'Enter reps (e.g. 10 or 8-12)';
    }
    if (repOrTime === 'duration' && (!durationInput || isNaN(durationInput))) {
      errors.duration = 'Enter duration in seconds';
    }
    if (!descInput.trim() || descInput.trim().length < 15) {
      errors.desc = 'Add a short description (at least 15 characters)';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const saveExercise = async () => {
    if (!validateForm()) return;

    setSaving(true);

    const newExercise = {
      id: makeId(),
      name: exerciseName.trim(),
      category: chosenCategory,
      pumpLevel: chosenPumpLevel,
      sets: parseInt(setsInput),
      reps: repOrTime === 'reps' ? repsInput.trim() : null,
      duration: repOrTime === 'duration' ? parseInt(durationInput) : null,
      desc: descInput.trim(),
      tips: tipsInput.trim() || 'Focus on form over speed.',
      equipment: equipInput.trim() || 'none',
      timesLogged: 0,
    };

    try {
      const existing = await AsyncStorage.getItem(STORAGE_KEY_EXERCISES);
      const list = existing ? JSON.parse(existing) : [];
      list.push(newExercise);
      await AsyncStorage.setItem(STORAGE_KEY_EXERCISES, JSON.stringify(list));

      setSaving(false);
      Alert.alert(
        '✅ Exercise Added!',
        `"${newExercise.name}" is now in your list.`,
        [{ text: 'Nice!', onPress: () => navigation.goBack() }]
      );
    } catch (e) {
      setSaving(false);
      Alert.alert('Error', 'Could not save the exercise. Try again.');
      console.log('Save error:', e);
    }
  };

  // helper to render a field error message
  const FieldError = ({ fieldKey }) =>
    formErrors[fieldKey]
      ? <Text style={styles.errorText}>{formErrors[fieldKey]}</Text>
      : null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>← Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Exercise</Text>
          <View style={{ width: 70 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.formContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Exercise name */}
          <Text style={styles.fieldLabel}>Exercise Name *</Text>
          <TextInput
            style={[styles.textInput, formErrors.name && styles.inputError]}
            placeholder="e.g. Romanian Deadlift"
            placeholderTextColor={colors.textMuted}
            value={exerciseName}
            onChangeText={setExerciseName}
          />
          <FieldError fieldKey="name" />

          {/* Category picker */}
          <Text style={styles.fieldLabel}>Category *</Text>
          <View style={styles.categoryGrid}>
            {categoryOptions.map((cat) => {
              const catColor = colors.categoryColors[cat];
              const picked = chosenCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.catBtn,
                    picked && { backgroundColor: catColor + '33', borderColor: catColor }
                  ]}
                  onPress={() => setChosenCategory(cat)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.catDot, { backgroundColor: catColor }]} />
                  <Text style={[styles.catBtnText, picked && { color: catColor, fontWeight: '700' }]}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Pump Level */}
          <Text style={styles.fieldLabel}>Pump Level *</Text>
          <View style={styles.pumpRow}>
            {[1, 2, 3].map((lvl) => (
              <TouchableOpacity
                key={lvl}
                style={[styles.pumpBtn, chosenPumpLevel === lvl && styles.pumpBtnActive]}
                onPress={() => setChosenPumpLevel(lvl)}
              >
                <Text style={[styles.pumpBtnText, chosenPumpLevel === lvl && styles.pumpBtnTextActive]}>
                  {lvl === 1 ? '🟢 Beginner' : lvl === 2 ? '🟡 Moderate' : '🔴 Intense'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Sets */}
          <Text style={styles.fieldLabel}>Sets *</Text>
          <TextInput
            style={[styles.textInput, styles.shortInput, formErrors.sets && styles.inputError]}
            placeholder="3"
            placeholderTextColor={colors.textMuted}
            keyboardType="numeric"
            value={setsInput}
            onChangeText={setSetsInput}
          />
          <FieldError fieldKey="sets" />

          {/* Reps or Duration toggle */}
          <Text style={styles.fieldLabel}>Type</Text>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[styles.toggleBtn, repOrTime === 'reps' && styles.toggleBtnActive]}
              onPress={() => setRepOrTime('reps')}
            >
              <Text style={[styles.toggleText, repOrTime === 'reps' && styles.toggleTextActive]}>
                Reps
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, repOrTime === 'duration' && styles.toggleBtnActive]}
              onPress={() => setRepOrTime('duration')}
            >
              <Text style={[styles.toggleText, repOrTime === 'duration' && styles.toggleTextActive]}>
                Duration (sec)
              </Text>
            </TouchableOpacity>
          </View>

          {repOrTime === 'reps' ? (
            <>
              <TextInput
                style={[styles.textInput, styles.shortInput, formErrors.reps && styles.inputError]}
                placeholder="e.g. 10 or 8-12"
                placeholderTextColor={colors.textMuted}
                value={repsInput}
                onChangeText={setRepsInput}
              />
              <FieldError fieldKey="reps" />
            </>
          ) : (
            <>
              <TextInput
                style={[styles.textInput, styles.shortInput, formErrors.duration && styles.inputError]}
                placeholder="e.g. 45"
                placeholderTextColor={colors.textMuted}
                keyboardType="numeric"
                value={durationInput}
                onChangeText={setDurationInput}
              />
              <FieldError fieldKey="duration" />
            </>
          )}

          {/* Description */}
          <Text style={styles.fieldLabel}>Description *</Text>
          <TextInput
            style={[styles.textInput, styles.multilineInput, formErrors.desc && styles.inputError]}
            placeholder="How do you do this exercise? Any form cues?"
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={4}
            value={descInput}
            onChangeText={setDescInput}
          />
          <FieldError fieldKey="desc" />

          {/* Tips (optional) */}
          <Text style={styles.fieldLabel}>Coach Tip  <Text style={styles.optionalTag}>(optional)</Text></Text>
          <TextInput
            style={[styles.textInput, styles.multilineInput]}
            placeholder="Any extra tip for this move?"
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={2}
            value={tipsInput}
            onChangeText={setTipsInput}
          />

          {/* Equipment */}
          <Text style={styles.fieldLabel}>Equipment  <Text style={styles.optionalTag}>(optional)</Text></Text>
          <TextInput
            style={styles.textInput}
            placeholder="e.g. dumbbells, barbell, or leave blank for none"
            placeholderTextColor={colors.textMuted}
            value={equipInput}
            onChangeText={setEquipInput}
          />

          {/* Save button */}
          <TouchableOpacity
            style={[styles.saveBtn, saving && { opacity: 0.6 }]}
            onPress={saveExercise}
            disabled={saving}
            activeOpacity={0.8}
          >
            <Text style={styles.saveBtnText}>
              {saving ? 'Saving...' : '+ Add to My List'}
            </Text>
          </TouchableOpacity>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {},
  backBtnText: {
    color: colors.accentLight,
    fontSize: 15,
    fontWeight: '600',
  },
  headerTitle: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: '700',
  },
  formContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  fieldLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
    letterSpacing: 0.4,
  },
  optionalTag: {
    color: colors.textMuted,
    fontWeight: '400',
    fontSize: 12,
  },
  textInput: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.textPrimary,
    fontSize: 15,
  },
  shortInput: {
    width: 130,
  },
  multilineInput: {
    height: 90,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  inputError: {
    borderColor: colors.danger,
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 4,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  catDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  catBtnText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  pumpRow: {
    flexDirection: 'row',
    gap: 8,
  },
  pumpBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  pumpBtnActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accent + '22',
  },
  pumpBtnText: {
    color: colors.textMuted,
    fontSize: 12,
  },
  pumpBtnTextActive: {
    color: colors.accentLight,
    fontWeight: '700',
  },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  toggleBtnActive: {
    backgroundColor: colors.accent,
  },
  toggleText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  toggleTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  saveBtn: {
    backgroundColor: colors.accent,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});

export default AddExerciseScreen;
