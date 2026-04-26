
import { useExercises } from '../context/ExerciseContext';
import ExerciseCard from '../components/ExerciseCard';
import { CheckCircle2, Flame, Timer } from 'lucide-react';
import { motion } from 'framer-motion';

const CompletedScreen = () => {
  const { exercises, stats } = useExercises();
  const completedExercises = exercises.filter(ex => ex.completed);

  return (
    <div className="pb-24 pt-4 md:pt-20 px-4 max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-white mb-1">Completed</h1>
        <p className="text-slate-400 text-lg">Your accomplishments for today</p>
      </header>

      {completedExercises.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 flex flex-col items-center">
              <Flame className="w-8 h-8 text-emerald-500 mb-2" />
              <span className="text-3xl font-black text-white">{stats.totalCalories}</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Calories Burned</span>
            </div>
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-6 flex flex-col items-center">
              <Timer className="w-8 h-8 text-indigo-500 mb-2" />
              <span className="text-3xl font-black text-white">{stats.totalMinutes}</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Minutes</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedExercises.map(exercise => (
              <ExerciseCard key={exercise.id} exercise={exercise} />
            ))}
          </div>
        </>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20 bg-slate-800/50 rounded-3xl border border-slate-800 border-dashed"
        >
          <div className="bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-slate-600 w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No completed exercises yet</h2>
          <p className="text-slate-400 max-w-xs mx-auto">
            Get started with your first workout and track your progress here!
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default CompletedScreen;
