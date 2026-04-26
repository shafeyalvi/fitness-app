
import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_EXERCISES } from '../data/exercises';

export interface Exercise {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  duration: number;
  calories: number;
  description: string;
  muscles: string;
  image: string;
  completed: boolean;
}

interface ExerciseContextType {
  exercises: Exercise[];
  addExercise: (exercise: Omit<Exercise, 'id' | 'completed'>) => void;
  toggleComplete: (id: string) => void;
  deleteExercise: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  stats: {
    totalCompleted: number;
    totalCalories: number;
    totalMinutes: number;
    progress: number;
  };
}

const ExerciseContext = createContext<ExerciseContextType | undefined>(undefined);

export const ExerciseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [exercises, setExercises] = useState<Exercise[]>(() => {
    const saved = localStorage.getItem('fitness_tracker_exercises');
    return saved ? JSON.parse(saved) : INITIAL_EXERCISES;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    localStorage.setItem('fitness_tracker_exercises', JSON.stringify(exercises));
  }, [exercises]);

  const addExercise = (newExercise: Omit<Exercise, 'id' | 'completed'>) => {
    const exercise: Exercise = {
      ...newExercise,
      id: Math.random().toString(36).substr(2, 9),
      completed: false,
    };
    setExercises(prev => [exercise, ...prev]);
  };

  const toggleComplete = (id: string) => {
    setExercises(prev => prev.map(ex => 
      ex.id === id ? { ...ex, completed: !ex.completed } : ex
    ));
  };

  const deleteExercise = (id: string) => {
    if (window.confirm('Are you sure you want to delete this exercise?')) {
      setExercises(prev => prev.filter(ex => ex.id !== id));
    }
  };

  const stats = {
    totalCompleted: exercises.filter(ex => ex.completed).length,
    totalCalories: exercises.filter(ex => ex.completed).reduce((sum, ex) => sum + ex.calories, 0),
    totalMinutes: exercises.filter(ex => ex.completed).reduce((sum, ex) => sum + ex.duration, 0),
    progress: exercises.length > 0 ? (exercises.filter(ex => ex.completed).length / exercises.length) * 100 : 0,
  };

  return (
    <ExerciseContext.Provider value={{
      exercises,
      addExercise,
      toggleComplete,
      deleteExercise,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      stats
    }}>
      {children}
    </ExerciseContext.Provider>
  );
};

export const useExercises = () => {
  const context = useContext(ExerciseContext);
  if (!context) throw new Error('useExercises must be used within ExerciseProvider');
  return context;
};
