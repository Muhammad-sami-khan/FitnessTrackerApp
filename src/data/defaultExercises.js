const starterMoves = [
  {
    id: 'mv_a1',
    name: 'Push-Up',
    category: 'chest',
    pumpLevel: 1,
    sets: 3,
    reps: '12-15',
    duration: null,
    desc: 'Begin in a high plank position with hands shoulder-width apart. ' +
      'Lower your chest until it nearly touches the ground, keeping your elbows at roughly 45 degrees. ' +
      'Press back up in one smooth motion. Avoid letting your lower back sag.',
    tips: 'Slow the descent to 3 counts — that is where real chest strength is built.',
    equipment: 'none',
    timesLogged: 0,
  },
  {
    id: 'mv_a2',
    name: 'Pull-Up',
    category: 'back',
    pumpLevel: 3,
    sets: 3,
    reps: '6-10',
    duration: null,
    desc: 'Grip the bar with palms facing away, hands slightly wider than shoulders. ' +
      'Pull yourself up until your chin clears the bar, then lower with control. ' +
      'Beginners can try jumping to the top position and lowering slowly.',
    tips: 'Think about pulling your elbows toward your hips rather than just pulling up.',
    equipment: 'pull-up bar',
    timesLogged: 0,
  },
  {
    id: 'mv_a3',
    name: 'Squat',
    category: 'legs',
    pumpLevel: 2,
    sets: 4,
    reps: '10-12',
    duration: null,
    desc: 'Stand with feet roughly hip-width apart and toes turned out slightly. ' +
      'Sit back and down like you are lowering onto a chair, keeping your chest tall. ' +
      'Drive through your whole foot to return to standing.',
    tips: 'Record yourself from the side once — most people are surprised how shallow their squat actually is.',
    equipment: 'none',
    timesLogged: 0,
  },
  {
    id: 'mv_a4',
    name: 'Plank',
    category: 'core',
    pumpLevel: 1,
    sets: 3,
    reps: null,
    duration: 45,
    desc: 'Forearms on the ground, elbows below shoulders, body in a straight line head to heel. ' +
      'The challenge is keeping everything tight at once: abs, glutes, and quads all engaged.',
    tips: 'Pick a spot on the floor to stare at — it stops your hips from drifting.',
    equipment: 'none',
    timesLogged: 0,
  },
  {
    id: 'mv_a5',
    name: 'Shoulder Press',
    category: 'shoulders',
    pumpLevel: 2,
    sets: 3,
    reps: '8-10',
    duration: null,
    desc: 'Hold dumbbells at ear height, palms forward. Press straight overhead until arms are nearly extended, ' +
      'then bring them back down with control. Standing version challenges your balance and core more.',
    tips: 'Exhale on the press, inhale on the way down — rhythm matters.',
    equipment: 'dumbbells',
    timesLogged: 0,
  },
  {
    id: 'mv_a6',
    name: 'Bicep Curl',
    category: 'arms',
    pumpLevel: 1,
    sets: 3,
    reps: '10-12',
    duration: null,
    desc: 'Hold a dumbbell in each hand, arms fully extended at your sides. ' +
      'Curl both weights toward your shoulders without letting your elbows drift forward. ' +
      'The lowering phase — when your arms extend back down — is half the exercise.',
    tips: 'Squeeze hard at the top for one second before releasing.',
    equipment: 'dumbbells',
    timesLogged: 0,
  },
  {
    id: 'mv_a7',
    name: 'Burpee',
    category: 'cardio',
    pumpLevel: 3,
    sets: 3,
    reps: '10',
    duration: null,
    desc: 'From standing, drop your hands to the floor, kick your feet back into a push-up position, ' +
      'perform one push-up, jump your feet back in, then explode upward into a jump. ' +
      'There is no break between steps — that is the whole point.',
    tips: 'Control the landing with bent knees to protect your joints.',
    equipment: 'none',
    timesLogged: 0,
  },
  {
    id: 'mv_a8',
    name: 'Deadlift',
    category: 'back',
    pumpLevel: 3,
    sets: 3,
    reps: '5-8',
    duration: null,
    desc: 'Stand with the bar over your mid-foot, grip just outside your legs. ' +
      'Hinge at the hip to grab the bar, set your back flat, then drive the floor away rather than pulling up. ' +
      'The bar should stay close to your body the entire way up.',
    tips: 'Take a big breath before each rep and hold it through the hardest part of the lift.',
    equipment: 'barbell',
    timesLogged: 0,
  },
];

export default starterMoves;
