import { LayoutDashboard, Dumbbell, LineChart, Users, Settings, LogOut, HelpCircle } from 'lucide-react';
import { resetProgress } from '../utils/workoutData';

export default function Sidebar({ closeMobileMenu }) {
  const handleReset = () => {
    resetProgress();
    window.location.reload();
  };

  const handleNavClick = () => {
    if (closeMobileMenu) {
      closeMobileMenu();
    }
  };

  return (
    <div className="w-full md:w-64 h-full bg-kinetic-dark-bg flex flex-col border-r border-kinetic-dark-border">
      {/* Brand */}
      <div className="p-4 md:p-6">
        <h1 className="font-display font-black text-xl md:text-2xl italic tracking-wider text-kinetic-cyan glow-text-cyan flex items-center gap-2">
          KINETIC NOIR
        </h1>
      </div>

      {/* User Profile */}
      <div className="px-4 md:px-6 py-4 flex items-center gap-4">
        <div className="w-10 md:w-12 h-10 md:h-12 rounded-full overflow-hidden border-2 border-kinetic-dark-border flex-shrink-0">
          {/* Avatar placeholder */}
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_x_O3Y5O866380pS7q_v-O5-0sL2s-y-W1A&s" 
            alt="Sahil" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-white text-sm">Sahil</h3>
          <p className="text-[10px] font-display font-bold text-kinetic-yellow uppercase tracking-widest mt-0.5 truncate">Elite Level</p>
        </div>
      </div>

      {/* Reset Button */}
      <div className="px-4 md:px-6 py-4">
        <button 
          onClick={handleReset}
          className="w-full py-2.5 kinetic-btn-cyan text-xs md:text-sm flex items-center justify-center shadow-lg"
        >
          Reset Today
        </button>
      </div>

      {/* Primary Navigation */}
      <div className="px-2 md:px-4 py-4 md:py-6 flex-1 flex flex-col gap-1 md:gap-2 overflow-y-auto">
        <NavItem icon={<LayoutDashboard size={18} />} label="DASHBOARD" active onClick={handleNavClick} />
        <NavItem icon={<Dumbbell size={18} />} label="WORKOUTS" onClick={handleNavClick} />
        <NavItem icon={<LineChart size={18} />} label="PROGRESS" onClick={handleNavClick} />
        <NavItem icon={<Users size={18} />} label="COMMUNITY" onClick={handleNavClick} />
      </div>

      {/* Bottom Actions */}
      <div className="p-2 md:p-4 border-t border-kinetic-dark-border flex flex-col gap-1 md:gap-2">
        <NavItem icon={<HelpCircle size={18} />} label="SUPPORT" muted onClick={handleNavClick} />
        <NavItem icon={<LogOut size={18} />} label="LOGOUT" muted onClick={handleNavClick} />
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, muted, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-3 rounded-lg w-full text-left transition-all text-xs md:text-sm ${
      active 
        ? 'bg-kinetic-dark-panel border-l-2 border-kinetic-cyan pl-2 md:pl-3' 
        : 'hover:bg-kinetic-dark-panel/50'
    }`}>
      <span className={`flex-shrink-0 ${active ? 'text-kinetic-cyan' : muted ? 'text-gray-500' : 'text-gray-400'}`}>
        {icon}
      </span>
      <span className={`font-semibold tracking-wide truncate ${active ? 'text-white' : muted ? 'text-gray-500' : 'text-gray-300'}`}>
        {label}
      </span>
    </button>
  );
}
