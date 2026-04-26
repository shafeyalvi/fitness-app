
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExercises } from '../context/ExerciseContext';
import { ChevronLeft, Plus, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const AddExerciseScreen = () => {
  const navigate = useNavigate();
  const { addExercise } = useExercises();
  const [formData, setFormData] = useState({
    name: '',
    category: 'Strength',
    difficulty: 'Beginner',
    duration: '',
    calories: '',
    description: '',
    muscles: '',
    image: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addExercise({
      ...formData,
      duration: Number(formData.duration),
      calories: Number(formData.calories),
      image: formData.image || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800'
    });
    navigate('/');
  };

  const categories = ['Strength', 'Cardio', 'Core', 'HIIT', 'Flexibility'];
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="pb-24 pt-4 md:pt-20 px-4 max-w-2xl mx-auto"
    >
      <header className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-800 rounded-xl transition-colors"
        >
          <ChevronLeft className="text-white w-6 h-6" />
        </button>
        <h1 className="text-2xl font-black text-white">Create Exercise</h1>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-widest">Exercise Name</label>
            <input
              required
              type="text"
              placeholder="e.g. Diamond Push-ups"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-widest">Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-widest">Difficulty</label>
              <select
                value={formData.difficulty}
                onChange={e => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
              >
                {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-widest">Duration (min)</label>
              <input
                required
                type="number"
                placeholder="10"
                value={formData.duration}
                onChange={e => setFormData({ ...formData, duration: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-widest">Calories</label>
              <input
                required
                type="number"
                placeholder="100"
                value={formData.calories}
                onChange={e => setFormData({ ...formData, calories: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-widest">Muscles (comma separated)</label>
            <input
              required
              type="text"
              placeholder="Chest, Triceps"
              value={formData.muscles}
              onChange={e => setFormData({ ...formData, muscles: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-widest">Image URL</label>
            <div className="relative">
              <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={formData.image}
                onChange={e => setFormData({ ...formData, image: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-widest">Description</label>
            <textarea
              required
              rows={4}
              placeholder="Describe the exercise..."
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2"
        >
          <Plus className="w-6 h-6" />
          Create Exercise
        </button>
      </form>
    </motion.div>
  );
};

export default AddExerciseScreen;
