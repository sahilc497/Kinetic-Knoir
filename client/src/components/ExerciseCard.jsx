import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';

export default function ExerciseCard({ exercise, index, isCompleted, onToggle }) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Formatting index for "01", "02" style
  const displayIndex = (index + 1).toString().padStart(2, '0');

  return (
    <div className="flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        className={`exercise-card group relative flex items-center gap-3 md:gap-4 lg:gap-6 p-3 md:p-4 rounded-lg md:rounded-2xl lg:rounded-[24px] cursor-pointer transition-all duration-300 ${
          isCompleted 
            ? 'bg-kinetic-dark-panel border-kinetic-cyan/20 border' 
            : 'bg-kinetic-dark-panel border-transparent border'
        } hover:border-kinetic-cyan/30`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Index Number Box */}
        <div className={`exercise-index w-11 md:w-14 h-11 md:h-14 rounded-lg md:rounded-2xl flex items-center justify-center font-display font-black text-base md:text-xl tracking-tighter transition-colors duration-300 flex-shrink-0 ${
          isCompleted ? 'bg-kinetic-cyan text-kinetic-dark-bg' : 'bg-kinetic-dark-card text-kinetic-cyan'
        }`}>
          {displayIndex}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h4 className={`font-heading font-bold text-base md:text-lg tracking-tight transition-all duration-300 ${
            isCompleted ? 'text-gray-500 line-through' : 'text-white'
          }`}>
            {exercise.name}
          </h4>
          <div className="flex items-center gap-2 md:gap-4 mt-0.5 overflow-x-auto">
             <p className="text-[9px] md:text-[10px] font-display font-bold text-gray-500 tracking-widest uppercase whitespace-nowrap">
               {exercise.sets} SETS × {exercise.reps} REPS • {exercise.weight || 'BW'}
             </p>
          </div>
        </div>

        {/* Checkmark Circle */}
        <motion.div
          whileTap={{ scale: 0.8 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          className={`exercise-checkbox w-9 md:w-10 h-9 md:h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
            isCompleted 
              ? 'bg-kinetic-cyan border-kinetic-cyan shadow-[0_0_15px_rgba(0,229,255,0.4)]' 
              : 'border-kinetic-dark-border bg-transparent group-hover:border-kinetic-cyan/50'
          }`}
        >
          {isCompleted ? (
            <Check size={18} className="text-kinetic-dark-bg md:w-5 md:h-5" strokeWidth={4} />
          ) : (
            <div className="w-4 md:w-5 h-4 md:h-5 rounded-full border border-kinetic-dark-border opacity-20" />
          )}
        </motion.div>
      </motion.div>

      {/* Expandable Tutorial */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 md:p-6 mt-2 bg-kinetic-dark-panel rounded-lg md:rounded-2xl lg:rounded-[32px] border border-kinetic-dark-border">
               {exercise.image && (
                 <img 
                   src={exercise.image} 
                   alt={exercise.name} 
                   className="w-full h-auto max-h-48 md:max-h-64 object-contain rounded-lg md:rounded-2xl mb-4 md:mb-6 bg-white/5"
                 />
               )}
               <h5 className="font-display font-bold text-[10px] text-kinetic-cyan tracking-[0.2em] uppercase mb-3 md:mb-4">Exercise Instruction</h5>
               <ul className="space-y-3 md:space-y-4">
                  {exercise.instructions.map((step, i) => (
                    <li key={i} className="flex gap-3 md:gap-4">
                       <span className="font-display font-black text-xs text-kinetic-cyan opacity-40 flex-shrink-0">{i+1}</span>
                       <p className="text-sm text-gray-400 leading-relaxed font-medium">{step}</p>
                    </li>
                  ))}
               </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
