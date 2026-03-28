import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import './index.css';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-kinetic-dark-bg text-gray-200 overflow-hidden font-sans">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="fixed top-4 left-4 z-30 md:hidden bg-kinetic-dark-panel border border-kinetic-dark-border rounded-lg p-2 text-kinetic-cyan hover:text-kinetic-yellow transition-colors"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isMenuOpen && (
        <button
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-20 md:hidden"
          style={{ background: 'rgba(0, 0, 0, 0.5)' }}
        />
      )}

      {/* Sidebar - Desktop visible, Mobile toggleable */}
      <div
        className={`
          hidden md:flex
          absolute md:static md:w-64 md:z-10 md:translate-x-0
          md:flex-col
          z-40 w-64
          transition-transform duration-300
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <Sidebar closeMobileMenu={() => setIsMenuOpen(false)} />
      </div>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden" id="main-scroll">
        <Dashboard />
      </main>
    </div>
  );
}
