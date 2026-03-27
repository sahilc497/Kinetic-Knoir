import { LayoutDashboard, Dumbbell, LineChart, Users, Settings, LogOut, HelpCircle } from 'lucide-react';
import { resetProgress } from '../utils/workoutData';

export default function Sidebar() {
  const handleReset = () => {
    resetProgress();
    window.location.reload();
  };

  return (
    <div className="w-64 h-full bg-kinetic-dark-bg flex flex-col border-r border-kinetic-dark-border">
      {/* Brand */}
      <div className="p-6">
        <h1 className="font-display font-black text-2xl italic tracking-wider text-kinetic-cyan glow-text-cyan flex items-center gap-2">
          KINETIC NOIR
        </h1>
      </div>

      {/* User Profile */}
      <div className="px-6 py-4 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-kinetic-dark-border">
          {/* Avatar placeholder */}
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_x_O3Y5O866380pS7q_v-O5-0sL2s-y-W1A&s" 
            alt="Sahil" 
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="font-bold text-white text-sm">Sahil</h3>
          <p className="text-[10px] font-display font-bold text-kinetic-yellow uppercase tracking-widest mt-0.5">Elite Level</p>
        </div>
      </div>

      {/* Reset Button */}
      <div className="px-6 py-4">
        <button 
          onClick={handleReset}
          className="w-full py-2.5 kinetic-btn-cyan text-sm flex items-center justify-center shadow-lg"
        >
          Reset Today
        </button>
      </div>

      {/* Primary Navigation */}
      <div className="px-4 py-6 flex-1 flex flex-col gap-2">
        <NavItem icon={<LayoutDashboard size={18} />} label="DASHBOARD" active />
        <NavItem icon={<Dumbbell size={18} />} label="WORKOUTS" />
        <NavItem icon={<LineChart size={18} />} label="PROGRESS" />
        <NavItem icon={<Users size={18} />} label="COMMUNITY" />
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-kinetic-dark-border flex flex-col gap-2">
        <NavItem icon={<HelpCircle size={18} />} label="SUPPORT" muted />
        <NavItem icon={<LogOut size={18} />} label="LOGOUT" muted />
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, muted }) {
  return (
    <button className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left transition-all ${
      active 
        ? 'bg-kinetic-dark-panel border-l-2 border-kinetic-cyan pl-3' 
        : 'hover:bg-kinetic-dark-panel/50'
    }`}>
      <span className={`${active ? 'text-kinetic-cyan' : muted ? 'text-gray-500' : 'text-gray-400'}`}>
        {icon}
      </span>
      <span className={`text-xs font-semibold tracking-wide ${active ? 'text-white' : muted ? 'text-gray-500' : 'text-gray-300'}`}>
        {label}
      </span>
    </button>
  );
}
