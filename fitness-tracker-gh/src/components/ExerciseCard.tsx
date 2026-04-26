
import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Flame, CheckCircle2, ChevronRight, Trash2 } from 'lucide-react';
import { Exercise, useExercises } from '../context/ExerciseContext';
import { motion } from 'framer-motion';

interface Props {
  exercise: Exercise;
}

const ExerciseCard: React.FC<Props> = ({ exercise }) => {
  const { toggleComplete, deleteExercise } = useExercises();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-700 hover:border-indigo-500/50 transition-colors group"
    >
      <Link to={`/exercise/${exercise.id}`} className="block relative aspect-video overflow-hidden">
        <img
          src={exercise.image}
          alt={exercise.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 bg-indigo-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
          {exercise.category}
        </span>
        {exercise.completed && (
          <div className="absolute top-3 right-3 bg-emerald-500 text-white p-1 rounded-full">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        )}
      </Link>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white line-clamp-1">{exercise.name}</h3>
          <button
            onClick={(e) => {
              e.preventDefault();
              deleteExercise(exercise.id);
            }}
            className="text-slate-500 hover:text-red-500 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-4 text-slate-400 text-sm mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{exercise.duration}m</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4" />
            <span>{exercise.calories} cal</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => toggleComplete(exercise.id)}
            className={`flex-1 py-2 px-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
              exercise.completed
                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/50 hover:bg-emerald-500/20'
                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20'
            }`}
          >
            {exercise.completed ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Done
              </>
            ) : (
              'Mark Complete'
            )}
          </button>
          <Link
            to={`/exercise/${exercise.id}`}
            className="p-2 bg-slate-700 text-slate-300 rounded-xl hover:bg-slate-600 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ExerciseCard;
