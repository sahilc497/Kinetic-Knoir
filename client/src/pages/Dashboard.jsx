import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, Footprints, Heart, Bell, Settings } from 'lucide-react';
import ExerciseCard from '../components/ExerciseCard';
import {
  getTodayWorkout,
  getProgress,
  toggleExerciseStatus,
} from '../utils/workoutData';

export default function Dashboard() {
  const [workout, setWorkout] = useState(getTodayWorkout());
  const [completedCount, setCompletedCount] = useState(0);
  const [completedExercises, setCompletedExercises] = useState([]);

  useEffect(() => {
    const progress = getProgress();
    setCompletedExercises(progress);
    setCompletedCount(progress.length);
  }, []);

  const handleToggle = (exerciseName) => {
    const updated = toggleExerciseStatus(exerciseName);
    setCompletedExercises(updated);
    setCompletedCount(updated.length);
  };

  const totalCalories = workout.exercises
    .filter(ex => completedExercises.includes(ex.name))
    .reduce((sum, ex) => sum + (ex.calories || 0), 0);

  const progressPercentage = Math.round((completedCount / (workout.exercises.length || 1)) * 100);

  return (
    <div className="flex h-full w-full">
      {/* Central Content Column */}
      <div className="flex-1 p-8 overflow-y-auto">
        {/* Top Header */}
        <div className="flex justify-between items-start mb-10">
          <div>
            <p className="font-display font-bold text-kinetic-yellow text-xs tracking-[0.2em] mb-2 uppercase">
              {workout.date} • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </p>
            <h1 className="font-heading font-extrabold text-5xl text-white tracking-tight leading-tight">
              Let's crush today's workout
            </h1>
          </div>
          <div className="bg-[#1e1e24] p-6 rounded-3xl border border-kinetic-dark-border text-center min-w-[120px]">
            <p className="text-[10px] font-display font-bold text-gray-500 mb-1 tracking-widest uppercase">Completed</p>
            <p className="text-3xl font-display font-black text-kinetic-cyan glow-text-cyan">
              {completedCount}<span className="text-gray-600">/{workout.exercises.length}</span>
            </p>
          </div>
        </div>

        {/* Main Banner */}
        <div className="relative w-full h-80 rounded-[40px] overflow-hidden mb-12 border border-kinetic-dark-border group bg-kinetic-dark-panel">
           {/* Background Image Abstract / Dark */}
           <div className="absolute inset-0 bg-linear-to-br from-kinetic-dark-panel via-kinetic-dark-card to-kinetic-dark-bg opacity-80" />
           <div className="absolute inset-0 flex flex-col justify-end p-10">
              <div className="bg-kinetic-cyan/10 text-kinetic-cyan text-[10px] font-display font-bold px-4 py-1.5 rounded-full w-fit mb-4 border border-kinetic-cyan/30">
                STRENGTH PHASE
              </div>
              <h2 className="font-display font-black text-8xl italic text-kinetic-cyan glow-text-cyan tracking-tighter leading-[0.8]">
                {workout.type}
              </h2>
              <div className="flex items-center gap-6 mt-8 text-gray-400 font-display font-bold text-xs tracking-widest">
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-kinetic-yellow" />
                  75 MINS
                </span>
                <span className="flex items-center gap-2">
                  <Flame size={14} className="text-kinetic-yellow" />
                  {workout.exercises.reduce((sum, ex) => sum + (ex.calories || 0), 0)} KCAL
                </span>
              </div>
           </div>
           
           {/* Decorative Image Mask Placeholder */}
           <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-10 pointer-events-none">
              <div className="w-64 h-64 rounded-full border-white" style={{ borderWidth: '20px', borderStyle: 'solid' }} />
           </div>
        </div>

        {/* Protocol List */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-bold text-xl text-white">Exercise Protocol</h3>
            <span className="text-[10px] font-display font-bold text-gray-500 tracking-[0.3em] uppercase opacity-50">Phase 1 of 3</span>
          </div>
          <div className="flex flex-col gap-4">
            {workout.exercises.map((exercise, index) => (
              <ExerciseCard
                key={exercise.name}
                exercise={exercise}
                index={index}
                isCompleted={completedExercises.includes(exercise.name)}
                onToggle={() => handleToggle(exercise.name)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Metrics Column */}
      <div className="w-[380px] h-full p-8 border-l border-kinetic-dark-border bg-kinetic-dark-bg overflow-y-auto">
        <div className="flex justify-end gap-4 mb-10">
          <button className="w-10 h-10 rounded-full bg-kinetic-dark-panel border border-kinetic-dark-border flex items-center justify-center text-gray-400 hover:text-white transition-colors">
            <Bell size={18} />
          </button>
          <button className="w-10 h-10 rounded-full bg-kinetic-dark-panel border border-kinetic-dark-border flex items-center justify-center text-gray-400 hover:text-white transition-colors">
            <Settings size={18} />
          </button>
          <div className="w-10 h-10 rounded-full border-2 border-kinetic-dark-border overflow-hidden">
             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_x_O3Y5O866380pS7q_v-O5-0sL2s-y-W1A&s" alt="Avatar" />
          </div>
        </div>

        <div className="bg-kinetic-dark-panel rounded-[40px] p-8 border border-kinetic-dark-border mb-8">
          <h4 className="font-heading font-bold text-lg text-white mb-8">Daily Goal Progress</h4>
          
          <div className="relative w-48 h-48 mx-auto mb-10 flex items-center justify-center">
             <svg className="w-full h-full -rotate-90">
                <circle 
                  cx="96" cy="96" r="88" 
                  fill="none" stroke="var(--color-kinetic-dark-card)" strokeWidth="12" 
                />
                <circle 
                  cx="96" cy="96" r="88" 
                  fill="none" stroke="var(--color-kinetic-cyan)" strokeWidth="12" 
                  strokeDasharray={2 * Math.PI * 88}
                  strokeDashoffset={(2 * Math.PI * 88) * (1 - progressPercentage / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out glow-text-cyan"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(0, 229, 255, 0.4))' }}
                />
             </svg>
             <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-display font-black text-white">{progressPercentage}%</span>
                <span className="text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase mt-1">Complete</span>
             </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
               <div className="flex justify-between text-[10px] font-display font-bold tracking-widest lowercase">
                  <span className="text-gray-500 uppercase">Intensity Level</span>
                  <span className="text-kinetic-cyan uppercase">High</span>
               </div>
               <div className="h-1.5 w-full bg-kinetic-dark-card rounded-full overflow-hidden">
                  <div className="h-full bg-kinetic-cyan w-[85%] rounded-full" />
               </div>
            </div>
            <div className="flex flex-col gap-2">
               <div className="flex justify-between text-[10px] font-display font-bold tracking-widest lowercase">
                  <span className="text-gray-500 uppercase">Hydration</span>
                  <span className="text-kinetic-cyan">1.2L/3.0L</span>
               </div>
               <div className="h-1.5 w-full bg-kinetic-dark-card rounded-full overflow-hidden">
                  <div className="h-full bg-kinetic-cyan w-[40%] rounded-full" />
               </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
           <div className="bg-kinetic-dark-panel p-6 rounded-[32px] border border-kinetic-dark-border">
              <Footprints className="text-kinetic-yellow mb-4" size={24} />
              <p className="text-2xl font-display font-black text-white">4,812</p>
              <p className="text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase">Steps</p>
           </div>
           <div className="bg-kinetic-dark-panel p-6 rounded-[32px] border border-kinetic-dark-border">
              <Heart className="text-red-500 mb-4" size={24} />
              <p className="text-2xl font-display font-black text-white">72</p>
              <p className="text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase">Avg BPM</p>
           </div>
        </div>

        <div className="bg-kinetic-dark-panel p-6 rounded-[32px] border border-kinetic-dark-border border-dashed opacity-60">
           <p className="text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase mb-4">Tomorrow's Schedule</p>
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-kinetic-dark-card flex items-center justify-center">
                 <BedDouble size={20} className="text-kinetic-yellow" />
              </div>
              <div>
                 <p className="font-heading font-bold text-sm text-white uppercase">Rest Day</p>
                 <p className="text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase">Low Intensity Recovery</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function BedDouble({ size, className }) {
   return (
     <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
       <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>
     </svg>
   )
}

