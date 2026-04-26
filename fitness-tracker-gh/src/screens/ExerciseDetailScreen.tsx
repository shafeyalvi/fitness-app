
import { useParams, useNavigate } from 'react-router-dom';
import { useExercises } from '../context/ExerciseContext';
import { ChevronLeft, Clock, Flame, Dumbbell, Info, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ExerciseDetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { exercises, toggleComplete } = useExercises();
  
  const exercise = exercises.find(ex => ex.id === id);

  if (!exercise) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-white">
        <h2 className="text-2xl font-bold mb-4">Exercise not found</h2>
        <button 
          onClick={() => navigate('/')}
          className="bg-indigo-600 px-6 py-2 rounded-xl"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24 min-h-screen bg-slate-900"
    >
      {/* Hero Image */}
      <div className="relative h-96 w-full">
        <img 
          src={exercise.image} 
          alt={exercise.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
        
        {/* Top Controls */}
        <div className="absolute top-6 left-4 right-4 flex justify-between items-center">
          <button 
            onClick={() => navigate(-1)}
            className="p-3 bg-slate-900/50 backdrop-blur-md rounded-2xl text-white hover:bg-slate-900 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <span className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-xl shadow-lg">
            {exercise.category}
          </span>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-8 left-6">
          <h1 className="text-4xl font-black text-white mb-2">{exercise.name}</h1>
          <div className="flex gap-4">
            <span className="flex items-center gap-2 text-indigo-400 font-bold">
              <Dumbbell className="w-5 h-5" />
              {exercise.difficulty}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-4 relative z-10">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 flex flex-col items-center text-center">
            <Clock className="w-8 h-8 text-amber-500 mb-2" />
            <span className="text-2xl font-black text-white">{exercise.duration}</span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Minutes</span>
          </div>
          <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 flex flex-col items-center text-center">
            <Flame className="w-8 h-8 text-indigo-500 mb-2" />
            <span className="text-2xl font-black text-white">{exercise.calories}</span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Calories</span>
          </div>
        </div>

        <div className="space-y-8">
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-white">Description</h2>
            </div>
            <p className="text-slate-400 leading-relaxed text-lg">
              {exercise.description}
            </p>
          </section>

          <section>
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="w-5 h-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-white">Muscles Targeted</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {exercise.muscles.split(',').map(muscle => (
                <span key={muscle} className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-300 text-sm font-medium">
                  {muscle.trim()}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Action Button */}
        <div className="mt-12">
          <button
            onClick={() => toggleComplete(exercise.id)}
            className={`w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-2xl ${
              exercise.completed
                ? 'bg-emerald-500 text-white shadow-emerald-500/20'
                : 'bg-indigo-600 text-white shadow-indigo-600/20 hover:bg-indigo-500'
            }`}
          >
            {exercise.completed ? (
              <>
                <CheckCircle2 className="w-6 h-6" />
                Completed Today
              </>
            ) : (
              'Start Exercise'
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ExerciseDetailScreen;
