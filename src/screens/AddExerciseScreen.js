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
import palette from '../theme/colors';

const MOVES_KEY = 'fta_user_moves_v1';
const GROUP_OPTIONS = ['chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'cardio', 'custom'];

const generateMoveId = () => `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;

const CreateMoveScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [pickedGroup, setPickedGroup] = useState('custom');
  const [numSets, setNumSets] = useState('3');
  const [numReps, setNumReps] = useState('');
  const [numSecs, setNumSecs] = useState('');
  const [trackMode, setTrackMode] = useState('reps');
  const [about, setAbout] = useState('');
  const [hint, setHint] = useState('');
  const [gear, setGear] = useState('');
  const [intensity, setIntensity] = useState(1);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const runValidation = () => {
    const errs = {};
    if (!title.trim()) errs.title = 'Name your exercise';
    if (!numSets || isNaN(numSets) || parseInt(numSets, 10) < 1) errs.sets = 'Enter a valid sets count';
    if (trackMode === 'reps' && !numReps.trim()) errs.reps = 'Enter reps (e.g. 12 or 8–12)';
    if (trackMode === 'time' && (!numSecs || isNaN(numSecs))) errs.secs = 'Enter time in seconds';
    if (!about.trim() || about.trim().length < 15) errs.about = 'Write at least 15 characters';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = async () => {
    if (!runValidation()) return;
    setSubmitting(true);

    const newMove = {
      id: generateMoveId(),
      name: title.trim(),
      category: pickedGroup,
      pumpLevel: intensity,
      sets: parseInt(numSets, 10),
      reps: trackMode === 'reps' ? numReps.trim() : null,
      duration: trackMode === 'time' ? parseInt(numSecs, 10) : null,
      desc: about.trim(),
      tips: hint.trim() || 'Stay consistent and focus on controlled movement.',
      equipment: gear.trim() || 'none',
      timesLogged: 0,
    };

    try {
      const existing = await AsyncStorage.getItem(MOVES_KEY);
      const parsed = existing ? JSON.parse(existing) : [];
      parsed.push(newMove);
      await AsyncStorage.setItem(MOVES_KEY, JSON.stringify(parsed));
      setSubmitting(false);
      Alert.alert(
        '✅ Added!',
        `"${newMove.name}" is ready in your list.`,
        [{ text: 'Awesome!', onPress: () => navigation.goBack() }]
      );
    } catch (err) {
      setSubmitting(false);
      Alert.alert('Save Failed', 'Something went wrong. Please try again.');
      console.warn('handleSave error:', err);
    }
  };

  const InlineError = ({ field }) =>
    fieldErrors[field]
      ? <Text style={sheet.errMsg}>{fieldErrors[field]}</Text>
      : null;

  return (
    <SafeAreaView style={sheet.root}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

        <View style={sheet.topBar}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={sheet.cancelLink}>← Cancel</Text>
          </TouchableOpacity>
          <Text style={sheet.screenTitle}>New Move</Text>
          <View style={{ width: 70 }} />
        </View>

        <ScrollView contentContainerStyle={sheet.form} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

          <Text style={sheet.fieldName}>Exercise Name *</Text>
          <TextInput
            style={[sheet.input, fieldErrors.title && sheet.inputInvalid]}
            placeholder="e.g. Incline Dumbbell Press"
            placeholderTextColor={palette.textFaint}
            value={title}
            onChangeText={setTitle}
          />
          <InlineError field="title" />

          <Text style={sheet.fieldName}>Muscle Group *</Text>
          <View style={sheet.groupGrid}>
            {GROUP_OPTIONS.map((grp) => {
              const grpClr = palette.groupColors[grp];
              const chosen = pickedGroup === grp;
              return (
                <TouchableOpacity
                  key={grp}
                  style={[sheet.groupChip, chosen && { backgroundColor: grpClr + '30', borderColor: grpClr }]}
                  onPress={() => setPickedGroup(grp)}
                  activeOpacity={0.7}
                >
                  <View style={[sheet.groupDot, { backgroundColor: grpClr }]} />
                  <Text style={[sheet.groupChipText, chosen && { color: grpClr, fontWeight: '700' }]}>
                    {grp[0].toUpperCase() + grp.slice(1)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={sheet.fieldName}>Intensity Level *</Text>
          <View style={sheet.intensityRow}>
            {[1, 2, 3].map((lvl) => (
              <TouchableOpacity
                key={lvl}
                style={[sheet.lvlBtn, intensity === lvl && sheet.lvlBtnOn]}
                onPress={() => setIntensity(lvl)}
              >
                <Text style={[sheet.lvlBtnText, intensity === lvl && sheet.lvlBtnTextOn]}>
                  {lvl === 1 ? '🟢 Light' : lvl === 2 ? '🟡 Medium' : '🔴 Hard'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={sheet.fieldName}>Sets *</Text>
          <TextInput
            style={[sheet.input, sheet.inputNarrow, fieldErrors.sets && sheet.inputInvalid]}
            placeholder="3"
            placeholderTextColor={palette.textFaint}
            keyboardType="numeric"
            value={numSets}
            onChangeText={setNumSets}
          />
          <InlineError field="sets" />

          <Text style={sheet.fieldName}>Tracking Mode</Text>
          <View style={sheet.modeToggle}>
            {['reps', 'time'].map((mode) => (
              <TouchableOpacity
                key={mode}
                style={[sheet.modeBtn, trackMode === mode && sheet.modeBtnOn]}
                onPress={() => setTrackMode(mode)}
              >
                <Text style={[sheet.modeBtnText, trackMode === mode && sheet.modeBtnTextOn]}>
                  {mode === 'reps' ? 'Reps' : 'Timed (sec)'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {trackMode === 'reps' ? (
            <>
              <TextInput
                style={[sheet.input, sheet.inputNarrow, fieldErrors.reps && sheet.inputInvalid]}
                placeholder="e.g. 12 or 8–12"
                placeholderTextColor={palette.textFaint}
                value={numReps}
                onChangeText={setNumReps}
              />
              <InlineError field="reps" />
            </>
          ) : (
            <>
              <TextInput
                style={[sheet.input, sheet.inputNarrow, fieldErrors.secs && sheet.inputInvalid]}
                placeholder="e.g. 30"
                placeholderTextColor={palette.textFaint}
                keyboardType="numeric"
                value={numSecs}
                onChangeText={setNumSecs}
              />
              <InlineError field="secs" />
            </>
          )}

          <Text style={sheet.fieldName}>How to Perform *</Text>
          <TextInput
            style={[sheet.input, sheet.inputTall, fieldErrors.about && sheet.inputInvalid]}
            placeholder="Describe the movement and any key form points..."
            placeholderTextColor={palette.textFaint}
            multiline
            numberOfLines={4}
            value={about}
            onChangeText={setAbout}
          />
          <InlineError field="about" />

          <Text style={sheet.fieldName}>Trainer Tip  <Text style={sheet.optNote}>(optional)</Text></Text>
          <TextInput
            style={[sheet.input, sheet.inputTall]}
            placeholder="Any quick advice for this movement?"
            placeholderTextColor={palette.textFaint}
            multiline
            numberOfLines={2}
            value={hint}
            onChangeText={setHint}
          />

          <Text style={sheet.fieldName}>Equipment  <Text style={sheet.optNote}>(optional)</Text></Text>
          <TextInput
            style={sheet.input}
            placeholder="e.g. resistance band, dumbbell, or blank for none"
            placeholderTextColor={palette.textFaint}
            value={gear}
            onChangeText={setGear}
          />

          <TouchableOpacity
            style={[sheet.saveBtn, submitting && { opacity: 0.55 }]}
            onPress={handleSave}
            disabled={submitting}
            activeOpacity={0.8}
          >
            <Text style={sheet.saveBtnText}>
              {submitting ? 'Saving…' : '+ Save Move'}
            </Text>
          </TouchableOpacity>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const sheet = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.bg },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: palette.divider,
  },
  cancelLink: {
    color: palette.brandSoft,
    fontSize: 15,
    fontWeight: '600',
  },
  screenTitle: {
    color: palette.textBright,
    fontSize: 17,
    fontWeight: '700',
  },
  form: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  fieldName: {
    color: palette.textDim,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
    letterSpacing: 0.4,
  },
  optNote: {
    color: palette.textFaint,
    fontWeight: '400',
    fontSize: 12,
  },
  input: {
    backgroundColor: palette.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: palette.divider,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: palette.textBright,
    fontSize: 15,
  },
  inputNarrow: { width: 130 },
  inputTall: {
    height: 90,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  inputInvalid: { borderColor: palette.alert },
  errMsg: {
    color: palette.alert,
    fontSize: 12,
    marginTop: 4,
  },
  groupGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  groupChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: palette.divider,
    backgroundColor: palette.card,
  },
  groupDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  groupChipText: {
    color: palette.textDim,
    fontSize: 13,
  },
  intensityRow: {
    flexDirection: 'row',
    gap: 8,
  },
  lvlBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.divider,
    alignItems: 'center',
  },
  lvlBtnOn: {
    borderColor: palette.brand,
    backgroundColor: palette.brand + '22',
  },
  lvlBtnText: {
    color: palette.textFaint,
    fontSize: 12,
  },
  lvlBtnTextOn: {
    color: palette.brandSoft,
    fontWeight: '700',
  },
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: palette.card,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: palette.divider,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  modeBtnOn: { backgroundColor: palette.brand },
  modeBtnText: {
    color: palette.textDim,
    fontSize: 13,
    fontWeight: '500',
  },
  modeBtnTextOn: {
    color: '#fff',
    fontWeight: '700',
  },
  saveBtn: {
    backgroundColor: palette.brand,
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

export default CreateMoveScreen;
