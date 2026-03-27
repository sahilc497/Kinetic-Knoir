const EXERCISES = {
  DB_SQUAT: { 
    name: 'Dumbbell Squat', calories: 80, sets: 4, reps: 15, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/10/Dumbbell-Squat-resized.png',
    instructions: ['Hold dumbbells at your sides or resting on your shoulders.', 'Push your hips back and bend your knees to lower into a squat.', 'Keep your chest up and back straight.', 'Push through your heels to return to the starting position.']
  },
  LUNGES: { 
    name: 'Lunges', calories: 65, sets: 3, reps: 12, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/Dumbbell-Lunge-resized.png',
    instructions: ['Stand tall with dumbbells in each hand.', 'Take a big step forward with one leg and lower your hips until both knees are bent at a 90-degree angle.', 'Keep your front knee directly above your ankle.', 'Push off your front foot to return to the start.']
  },
  ROMANIAN_DEADLIFT: { 
    name: 'Romanian Deadlift', calories: 60, sets: 3, reps: 12, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/10/dumbbell-romanian-deadlift-resized.png',
    instructions: ['Hold dumbbells in front of your thighs with a slight bend in your knees.', 'Hinge at your hips, pushing your glutes back while keeping your back fully straight.', 'Lower the weights until you feel a stretch in your hamstrings.', 'Squeeze your glutes to stand back up.']
  },
  CALF_RAISES: { 
    name: 'Calf Raises', calories: 40, sets: 4, reps: 20, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/Dumbbell-Calf-Raise-resized.png',
    instructions: ['Stand with feet hip-width apart holding dumbbells.', 'Slowly raise your heels off the floor, squeezing your calves at the top.', 'Hold for a second at the top of the movement.', 'Slowly lower back to flat feet.']
  },
  RUSSIAN_TWISTS: { 
    name: 'Russian Twists', calories: 50, sets: 3, reps: 20, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/10/weighted-russian-twist-resized.png',
    instructions: ['Sit on the floor with your knees bent and feet elevated slightly.', 'Hold a single dumbbell in both hands in front of your chest.', 'Lean back slightly so your torso and thighs form a V-shape.', 'Twist your torso to the right, then to the left to complete one rep.']
  },
  LEG_RAISES: { 
    name: 'Leg Raises', calories: 45, sets: 3, reps: 15, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/lying-leg-raise-resized.png',
    instructions: ['Lie flat on your back with your legs straight and hands under your glutes for support.', 'Keep your core engaged to press your lower back into the floor.', 'Slowly lift your legs until they point toward the ceiling.', 'Slowly lower them back down without letting your heels touch the floor.']
  },
  FLOOR_DB_PRESS: { 
    name: 'Floor Dumbbell Press', calories: 60, sets: 3, reps: 12, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/11/dumbbell-floor-press-resized.png',
    instructions: ['Lie on your back with knees bent and feet flat on the floor.', 'Hold dumbbells above your chest with arms fully extended.', 'Lower the dumbbells until your triceps tap the floor.', 'Press the weights back up to the starting position.']
  },
  DB_PULLOVER: { 
    name: 'Dumbbell Pullover', calories: 50, sets: 3, reps: 12, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/cross-bench-dumbbell-pullover-resized.png',
    instructions: ['Lie flat on your back (or bench) holding a single dumbbell with both hands above your chest.', 'Keep a slight bend in your elbows and slowly lower the weight behind your head.', 'Feel the stretch in your lats and chest.', 'Pull the dumbbell back over to the starting position using your lats.']
  },
  SHOULDER_PRESS: { 
    name: 'Standing Shoulder Press', calories: 55, sets: 3, reps: 10, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/Dumbbell-Shoulder-Press-resized.png',
    instructions: ['Stand with feet shoulder-width apart, holding dumbbells at shoulder height.', 'Brace your core and avoid arching your lower back.', 'Press the dumbbells straight overhead until your arms are fully extended.', 'Slowly lower them back to shoulder height.']
  },
  LATERAL_RAISES: { 
    name: 'Lateral Raises', calories: 40, sets: 4, reps: 15, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/Dumbbell-Lateral-Raise-resized.png',
    instructions: ['Stand tall with a dumbbell in each hand resting by your sides.', 'Keep a slight bend in your elbows.', 'Raise your arms out to the sides until they are perfectly parallel with the floor.', 'Slowly lower them back down with control.']
  },
  TRICEP_EXTENSION: { 
    name: 'Overhead Tricep Extension', calories: 45, sets: 3, reps: 12, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/standing-dumbbell-triceps-extension-resized.png',
    instructions: ['Stand or sit, holding one heavy dumbbell vertically with both hands behind your head.', 'Keep your elbows pointing straight up toward the ceiling.', 'Extend your arms to push the weight overhead.', 'Lower the weight back behind your head by bending only your elbows.']
  },
  DB_ROW: { 
    name: 'One-Arm Dumbbell Row', calories: 55, sets: 3, reps: 10, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/one-arm-dumbbell-row-resized.png',
    instructions: ['Lean forward and brace yourself with one arm on a surface (or your knee).', 'Hold a dumbbell in your free hand hanging straight down.', 'Pull the dumbbell up toward your hip, keeping your elbow close to your body.', 'Squeeze your back muscle at the top, then lower with control.']
  },
  BENT_OVER_ROW: { 
    name: 'Bent-Over Dumbbell Row', calories: 65, sets: 3, reps: 12, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/bent-over-dumbbell-row-resized.png',
    instructions: ['Hold two dumbbells and hinge forward at the hips until your torso is nearly parallel to the floor.', 'Keep your back completely straight and core tight.', 'Pull both dumbbells up to your lower ribcage.', 'Squeeze your shoulder blades together, then slowly lower.']
  },
  REVERSE_FLY: { 
    name: 'Reverse Fly', calories: 45, sets: 3, reps: 12, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/dumbbell-reverse-fly-resized.png',
    instructions: ['Hinge forward at the hips exactly like a bent-over row.', 'Hold dumbbells with palms facing each other and arms slightly bent.', 'Raise the outward to the sides, squeezing your upper back muscles.', 'Lower the weights slowly under control.']
  },
  BICEP_CURL: { 
    name: 'Bicep Curl', calories: 40, sets: 4, reps: 12, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/dumbbell-curl-resized.png',
    instructions: ['Stand holding dumbbells down by your sides with your palms facing forward.', 'Keeping your elbows tucked strictly against your ribs, curl the weights up toward your shoulders.', 'Squeeze your biceps hard at the summit.', 'Slowly lower back down to full extension.']
  },
  HAMMER_CURL: { 
    name: 'Hammer Curl', calories: 45, sets: 3, reps: 15, 
    image: 'https://weighttraining.guide/wp-content/uploads/2016/05/hammer-curl-resized.png',
    instructions: ['Stand with dumbbells by your sides, but hold them with palms facing inward (neutral grip).', 'Curl the weights straight up toward your shoulders keeping the neutral grip.', 'Keep elbows locked at your sides.', 'Lower with steady control.']
  }
};

export const workoutPlan = {
  0: { // Sunday
    type: 'REST',
    exercises: [],
    message: 'Rest Day – Only 10K Steps',
  },
  1: { // Monday
    type: 'PUSH',
    exercises: [
      EXERCISES.FLOOR_DB_PRESS,
      EXERCISES.DB_PULLOVER,
      EXERCISES.SHOULDER_PRESS,
      EXERCISES.LATERAL_RAISES,
      EXERCISES.TRICEP_EXTENSION,
    ],
  },
  2: { // Tuesday
    type: 'PULL',
    exercises: [
      EXERCISES.DB_ROW,
      EXERCISES.BENT_OVER_ROW,
      EXERCISES.REVERSE_FLY,
      EXERCISES.BICEP_CURL,
      EXERCISES.HAMMER_CURL,
    ],
  },
  3: { // Wednesday
    type: 'LEGS + ABS',
    exercises: [
      EXERCISES.DB_SQUAT,
      EXERCISES.LUNGES,
      EXERCISES.ROMANIAN_DEADLIFT,
      EXERCISES.CALF_RAISES,
      EXERCISES.RUSSIAN_TWISTS,
      EXERCISES.LEG_RAISES,
    ],
  },
  4: { // Thursday
    type: 'PULL',
    exercises: [
      EXERCISES.DB_ROW,
      EXERCISES.BENT_OVER_ROW,
      EXERCISES.REVERSE_FLY,
      EXERCISES.BICEP_CURL,
      EXERCISES.HAMMER_CURL,
    ],
  },
  5: { // Friday
    type: 'PUSH',
    exercises: [
      EXERCISES.FLOOR_DB_PRESS,
      EXERCISES.DB_PULLOVER,
      EXERCISES.SHOULDER_PRESS,
      EXERCISES.LATERAL_RAISES,
      EXERCISES.TRICEP_EXTENSION,
    ],
  },
  6: { // Saturday
    type: 'LEGS + ABS',
    exercises: [
      EXERCISES.DB_SQUAT,
      EXERCISES.LUNGES,
      EXERCISES.ROMANIAN_DEADLIFT,
      EXERCISES.CALF_RAISES,
      EXERCISES.RUSSIAN_TWISTS,
      EXERCISES.LEG_RAISES,
    ],
  },
};

export const getTodayWorkout = () => {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0=Sun, 1=Mon, ... 6=Sat
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const todayWorkout = workoutPlan[dayOfWeek];

  return {
    day: days[dayOfWeek],
    date: now.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
    type: todayWorkout.type,
    exercises: todayWorkout.exercises,
    message: todayWorkout.message || null,
    isRestDay: todayWorkout.type === 'REST',
  };
};

export const getProgress = () => {
  const today = new Date().toDateString();
  const savedDate = localStorage.getItem('progressDate');
  if (savedDate !== today) {
    // Reset if it's a new day
    localStorage.removeItem('completedExercises');
    localStorage.setItem('progressDate', today);
    return [];
  }
  
  const savedExercises = localStorage.getItem('completedExercises');
  // Handle migration from string arrays to objects nicely, though completedExercises only saves strings.
  return savedExercises ? JSON.parse(savedExercises).filter(ex => typeof ex === 'string') : [];
};

export const saveProgress = (exercises) => {
  const today = new Date().toDateString();
  localStorage.setItem('progressDate', today);
  localStorage.setItem('completedExercises', JSON.stringify(exercises));
};

export const toggleExerciseStatus = (exerciseName) => {
  const current = getProgress();
  const updated = current.includes(exerciseName)
    ? current.filter(name => name !== exerciseName)
    : [...current, exerciseName];
  
  saveProgress(updated);
  return updated;
};

export const resetProgress = () => {
  localStorage.removeItem('completedExercises');
};
