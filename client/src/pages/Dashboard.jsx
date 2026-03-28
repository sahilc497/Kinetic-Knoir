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
    <div className="dashboard-container flex flex-col lg:flex-row h-full w-full">
      {/* Central Content Column */}
      <div className="dashboard-main flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto pt-16 md:pt-8 flex flex-col">
        {/* Top Header */}
        <div className="dashboard-header flex flex-col md:flex-row justify-between items-start md:items-start mb-4 md:mb-6 gap-4">
          <div className="min-w-0">
            <p className="font-display font-bold text-kinetic-yellow text-xs tracking-[0.2em] mb-2 uppercase">
              {workout.date} • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </p>
            <h1 className="dashboard-title font-heading font-extrabold text-2xl md:text-3xl lg:text-5xl text-white tracking-tight leading-tight">
              Let's crush today's workout
            </h1>
          </div>
          <div className="dashboard-completed bg-[#1e1e24] p-3 md:p-6 rounded-3xl border border-kinetic-dark-border text-center min-w-[100px] md:min-w-[120px] flex-shrink-0">
            <p className="text-[10px] font-display font-bold text-gray-500 mb-1 tracking-widest uppercase">Completed</p>
            <p className="text-xl md:text-3xl font-display font-black text-kinetic-cyan glow-text-cyan">
              {completedCount}<span className="text-gray-600 text-base md:text-2xl">/{workout.exercises.length}</span>
            </p>
          </div>
        </div>

        {/* Quick Progress Bar - Mobile Only */}
        <div className="lg:hidden mb-4 bg-kinetic-dark-panel rounded-xl p-3 border border-kinetic-dark-border">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-display font-bold text-gray-400 tracking-widest">PROGRESS</span>
            <span className="text-sm font-display font-bold text-kinetic-cyan">{progressPercentage}%</span>
          </div>
          <div className="h-2 w-full bg-kinetic-dark-card rounded-full overflow-hidden">
            <div 
              className="h-full bg-kinetic-cyan rounded-full transition-all duration-1000" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Main Banner */}
        <div className="dashboard-banner relative w-full h-40 md:h-72 lg:h-80 rounded-2xl lg:rounded-[40px] overflow-hidden mb-6 md:mb-8 lg:mb-12 border border-kinetic-dark-border group bg-kinetic-dark-panel">
           {/* Background Image Abstract / Dark */}
           <div className="absolute inset-0 bg-linear-to-br from-kinetic-dark-panel via-kinetic-dark-card to-kinetic-dark-bg opacity-80" />
           <div className="absolute inset-0 flex flex-col justify-end p-3 md:p-8 lg:p-10">
              <div className="bg-kinetic-cyan/10 text-kinetic-cyan text-[9px] md:text-[10px] font-display font-bold px-2 py-0.5 md:px-4 md:py-1.5 rounded-full w-fit mb-1 md:mb-4 border border-kinetic-cyan/30">
                STRENGTH PHASE
              </div>
              <h2 className="font-display font-black text-2xl md:text-6xl lg:text-8xl italic text-kinetic-cyan glow-text-cyan tracking-tighter leading-[0.8]">
                {workout.type}
              </h2>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-6 mt-2 md:mt-8 text-gray-400 font-display font-bold text-[9px] md:text-xs tracking-widest">
                <span className="flex items-center gap-1 md:gap-2">
                  <div className="w-2 h-2 md:w-4 md:h-4 rounded-full border-2 border-kinetic-yellow flex-shrink-0" />
                  75 MINS
                </span>
                <span className="flex items-center gap-1 md:gap-2">
                  <Flame size={12} className="text-kinetic-yellow flex-shrink-0 md:w-[14px]" />
                  {workout.exercises.reduce((sum, ex) => sum + (ex.calories || 0), 0)} KCAL
                </span>
              </div>
           </div>
           
           {/* Decorative Image Mask Placeholder */}
           <div className="absolute top-1/2 right-4 md:right-10 -translate-y-1/2 opacity-10 pointer-events-none hidden md:block">
              <div className="w-48 md:w-64 h-48 md:h-64 rounded-full border-white" style={{ borderWidth: '20px', borderStyle: 'solid' }} />
           </div>
        </div>

        {/* Protocol List - Scrollable */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-3 md:mb-6 gap-2 sticky top-0 bg-kinetic-dark-bg/80 backdrop-blur py-2 md:py-0 md:bg-transparent md:backdrop-blur-none">
            <h3 className="font-heading font-bold text-lg md:text-xl text-white">Exercise Protocol</h3>
            <span className="text-[10px] font-display font-bold text-gray-500 tracking-[0.3em] uppercase opacity-50">Phase 1 of 3</span>
          </div>
          <div className="flex flex-col gap-3 md:gap-4 pb-6">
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

      {/* Right Metrics Column - Desktop Only */}
      <div className="dashboard-right-panel hidden lg:flex w-full lg:w-[380px] h-full p-4 md:p-6 lg:p-8 border-t lg:border-t-0 lg:border-l border-kinetic-dark-border bg-kinetic-dark-bg overflow-y-auto flex-col">
        <div className="flex justify-end gap-2 md:gap-4 mb-6 md:mb-10">
          <button className="w-9 md:w-10 h-9 md:h-10 rounded-full bg-kinetic-dark-panel border border-kinetic-dark-border flex items-center justify-center text-gray-400 hover:text-white transition-colors flex-shrink-0">
            <Bell size={18} />
          </button>
          <button className="w-9 md:w-10 h-9 md:h-10 rounded-full bg-kinetic-dark-panel border border-kinetic-dark-border flex items-center justify-center text-gray-400 hover:text-white transition-colors flex-shrink-0">
            <Settings size={18} />
          </button>
          <div className="w-9 md:w-10 h-9 md:h-10 rounded-full border-2 border-kinetic-dark-border overflow-hidden flex-shrink-0">
             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_x_O3Y5O866380pS7q_v-O5-0sL2s-y-W1A&s" alt="Avatar" />
          </div>
        </div>

        <div className="bg-kinetic-dark-panel rounded-2xl md:rounded-3xl lg:rounded-[40px] p-4 md:p-6 lg:p-8 border border-kinetic-dark-border mb-6 md:mb-8">
          <h4 className="font-heading font-bold text-base md:text-lg text-white mb-6 md:mb-8">Daily Goal Progress</h4>
          
          <div className="progress-circle relative w-32 md:w-40 lg:w-48 h-32 md:h-40 lg:h-48 mx-auto mb-6 md:mb-10 flex items-center justify-center">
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
                <span className="text-2xl md:text-3xl lg:text-4xl font-display font-black text-white">{progressPercentage}%</span>
                <span className="text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase mt-1">Complete</span>
             </div>
          </div>

          <div className="flex flex-col gap-4 md:gap-6">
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

        <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
           <div className="bg-kinetic-dark-panel p-4 md:p-6 rounded-2xl md:rounded-[32px] border border-kinetic-dark-border">
              <Footprints className="text-kinetic-yellow mb-2 md:mb-4" size={20} />
              <p className="text-lg md:text-2xl font-display font-black text-white">4,812</p>
              <p className="text-[9px] md:text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase">Steps</p>
           </div>
           <div className="bg-kinetic-dark-panel p-4 md:p-6 rounded-2xl md:rounded-[32px] border border-kinetic-dark-border">
              <Heart className="text-red-500 mb-2 md:mb-4" size={20} />
              <p className="text-lg md:text-2xl font-display font-black text-white">72</p>
              <p className="text-[9px] md:text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase">Avg BPM</p>
           </div>
        </div>

        <div className="bg-kinetic-dark-panel p-4 md:p-6 rounded-2xl md:rounded-[32px] border border-kinetic-dark-border border-dashed opacity-60">
           <p className="text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase mb-3 md:mb-4">Tomorrow's Schedule</p>
           <div className="flex items-center gap-3 md:gap-4">
              <div className="w-10 md:w-12 h-10 md:h-12 rounded-xl md:rounded-2xl bg-kinetic-dark-card flex items-center justify-center flex-shrink-0">
                 <BedDouble size={18} className="text-kinetic-yellow" />
              </div>
              <div className="min-w-0">
                 <p className="font-heading font-bold text-xs md:text-sm text-white uppercase">Rest Day</p>
                 <p className="text-[9px] md:text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase truncate">Low Intensity Recovery</p>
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

