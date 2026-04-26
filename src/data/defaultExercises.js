// Starting exercises for the app - I picked a mix of gym classics
// and bodyweight stuff so it works for people without equipment too.
// Each exercise has a "pumpLevel" instead of boring "difficulty" - feels more gym-like.

const defaultExercises = [
  {
    id: 'ex_001',
    name: 'Push-Up',
    category: 'chest',
    pumpLevel: 1,          // 1 = beginner, 2 = moderate, 3 = fire
    sets: 3,
    reps: '12-15',
    duration: null,        // null means it's reps-based, not time-based
    desc: 'The classic upper body move. Keep your back flat and don\'t let your hips sag. ' +
          'If your wrists hurt, try making fists instead.',
    tips: 'Squeeze your chest at the top for an extra second.',
    equipment: 'none',
    timesLogged: 0,        // tracks how many times user has done this
  },
  {
    id: 'ex_002',
    name: 'Pull-Up',
    category: 'back',
    pumpLevel: 3,
    sets: 3,
    reps: '6-10',
    duration: null,
    desc: 'The king of back exercises. If you can\'t do a full one yet, ' +
          'jump up and lower yourself slowly - that\'s called a negative rep.',
    tips: 'Lead with your chest, not your chin.',
    equipment: 'pull-up bar',
    timesLogged: 0,
  },
  {
    id: 'ex_003',
    name: 'Squat',
    category: 'legs',
    pumpLevel: 2,
    sets: 4,
    reps: '10-12',
    duration: null,
    desc: 'Goes much deeper than just quads - your glutes, hamstrings, and core ' +
          'all fire up. Go to at least parallel with the floor.',
    tips: 'Push your knees out, not inward. Weight in your heels.',
    equipment: 'none',
    timesLogged: 0,
  },
  {
    id: 'ex_004',
    name: 'Plank',
    category: 'core',
    pumpLevel: 1,
    sets: 3,
    reps: null,
    duration: 45,          // 45 seconds
    desc: 'Simple but brutal if you really squeeze everything. ' +
          'Most people forget to clench their glutes and that makes a big difference.',
    tips: 'Don\'t hold your breath. Breathe steadily.',
    equipment: 'none',
    timesLogged: 0,
  },
  {
    id: 'ex_005',
    name: 'Shoulder Press',
    category: 'shoulders',
    pumpLevel: 2,
    sets: 3,
    reps: '8-10',
    duration: null,
    desc: 'Can be done seated or standing. Standing is harder because you need ' +
          'core stability too. Keep your ribs down - don\'t flare them.',
    tips: 'Don\'t lock out your elbows at the top.',
    equipment: 'dumbbells',
    timesLogged: 0,
  },
  {
    id: 'ex_006',
    name: 'Bicep Curl',
    category: 'arms',
    pumpLevel: 1,
    sets: 3,
    reps: '10-12',
    duration: null,
    desc: 'People think it\'s just curling up and down, but the real work is the ' +
          'slow lowering part. Take 3 seconds to bring it down.',
    tips: 'Don\'t swing your back. Pin your elbows to your sides.',
    equipment: 'dumbbells',
    timesLogged: 0,
  },
  {
    id: 'ex_007',
    name: 'Burpee',
    category: 'cardio',
    pumpLevel: 3,
    sets: 3,
    reps: '10',
    duration: null,
    desc: 'Everyone hates them. They work everything. Jump, drop to push-up, ' +
          'jump back up, repeat. No rest in between reps.',
    tips: 'Land softly from the jump. Don\'t thud your knees.',
    equipment: 'none',
    timesLogged: 0,
  },
  {
    id: 'ex_008',
    name: 'Deadlift',
    category: 'back',
    pumpLevel: 3,
    sets: 3,
    reps: '5-8',
    duration: null,
    desc: 'One of the most complete strength exercises there is. Hinge at the hips, ' +
          'not the lower back. Keep the bar close to your body throughout.',
    tips: 'Breath in before you pull, brace your core like you\'re about to get punched.',
    equipment: 'barbell',
    timesLogged: 0,
  },
];

export default defaultExercises;
