
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ExerciseProvider } from './context/ExerciseContext';
import Navbar from './components/Navbar';
import HomeScreen from './screens/HomeScreen';
import ExerciseDetailScreen from './screens/ExerciseDetailScreen';
import AddExerciseScreen from './screens/AddExerciseScreen';
import CompletedScreen from './screens/CompletedScreen';
import QuotesScreen from './screens/QuotesScreen';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/exercise/:id" element={<ExerciseDetailScreen />} />
        <Route path="/add" element={<AddExerciseScreen />} />
        <Route path="/completed" element={<CompletedScreen />} />
        <Route path="/quotes" element={<QuotesScreen />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ExerciseProvider>
      <Router>
        <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
          <Navbar />
          <main className="md:pt-4">
            <AnimatedRoutes />
          </main>
          
          {/* Subtle background glow */}
          <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
            <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
            <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-500/5 blur-[120px] rounded-full" />
          </div>
        </div>
      </Router>
    </ExerciseProvider>
  );
}

export default App;
