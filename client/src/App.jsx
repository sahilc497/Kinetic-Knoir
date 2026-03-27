import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import './index.css';

export default function App() {
  return (
    <div className="flex h-screen w-full bg-kinetic-dark-bg text-gray-200 overflow-hidden font-sans">
      <Sidebar />
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden" id="main-scroll">
        <Dashboard />
      </main>
    </div>
  );
}
