
import { Search, Trophy, Timer, Zap } from 'lucide-react';
import { useExercises } from '../context/ExerciseContext';
import ExerciseCard from '../components/ExerciseCard';

const CATEGORIES = ['All', 'Strength', 'Cardio', 'Core', 'HIIT', 'Flexibility'];

const HomeScreen = () => {
  const { 
    exercises, 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory,
    stats
  } = useExercises();

  const filteredExercises = exercises.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || ex.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pb-24 pt-4 md:pt-20 px-4 max-w-5xl mx-auto">
      {/* Header & Stats */}
      <header className="mb-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">Workout</h1>
            <p className="text-slate-400">Track your daily progress</p>
          </div>
          <div className="text-right">
            <span className="text-4xl font-black text-indigo-500">{Math.round(stats.progress)}%</span>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Daily Goal</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <StatCard icon={Trophy} label="Done" value={stats.totalCompleted} color="text-emerald-500" />
          <StatCard icon={Timer} label="Mins" value={stats.totalMinutes} color="text-amber-500" />
          <StatCard icon={Zap} label="Cals" value={stats.totalCalories} color="text-indigo-500" />
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search exercises..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full whitespace-nowrap font-semibold text-sm transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExercises.map(exercise => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </div>

      {filteredExercises.length === 0 && (
        <div className="text-center py-20">
          <div className="bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
            <Search className="text-slate-500 w-8 h-8" />
          </div>
          <h3 className="text-white font-bold text-xl mb-1">No exercises found</h3>
          <p className="text-slate-400">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }: any) => (
  <div className="bg-slate-800/50 border border-slate-800 rounded-2xl p-4 flex flex-col items-center text-center">
    <Icon className={`w-6 h-6 mb-2 ${color}`} />
    <span className="text-xl font-black text-white leading-tight">{value}</span>
    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{label}</span>
  </div>
);

export default HomeScreen;
