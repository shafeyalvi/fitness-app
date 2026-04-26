
import { NavLink } from 'react-router-dom';
import { Home, PlusCircle, CheckCircle2, Quote, Dumbbell } from 'lucide-react';

const Navbar = () => {
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: CheckCircle2, label: 'Completed', path: '/completed' },
    { icon: PlusCircle, label: 'Add', path: '/add' },
    { icon: Quote, label: 'Quotes', path: '/quotes' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 px-6 py-3 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div className="hidden md:flex items-center gap-2 text-indigo-500 font-bold text-xl mr-8">
          <Dumbbell className="w-8 h-8" />
          <span>FitTrack</span>
        </div>
        <div className="flex justify-around items-center w-full md:w-auto md:gap-8">
          {navItems.map(({ icon: Icon, label, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => `
                flex flex-col md:flex-row items-center gap-1 md:gap-2 transition-colors
                ${isActive ? 'text-indigo-500' : 'text-slate-400 hover:text-slate-200'}
              `}
            >
              <Icon className="w-6 h-6" />
              <span className="text-[10px] md:text-sm font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
