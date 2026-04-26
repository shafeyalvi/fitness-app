
import { useState, useEffect } from 'react';
import { Quote as QuoteIcon, RefreshCw, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Quote {
  q: string;
  a: string;
}

const FALLBACK_QUOTES = [
  { q: "The only bad workout is the one that didn't happen.", a: "Unknown" },
  { q: "Action is the foundational key to all success.", a: "Pablo Picasso" },
  { q: "Your body can stand almost anything. It’s your mind that you have to convince.", a: "Unknown" },
];

const QuotesScreen = () => {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchQuotes = async () => {
    setLoading(true);
    try {
      // Note: Using a proxy or direct fetch depending on CORS. 
      // ZenQuotes sometimes has CORS issues on direct client-side fetch.
      // We'll use a try-catch and fallback.
      const response = await fetch('https://zenquotes.io/api/quotes');
      const data = await response.json();
      if (Array.isArray(data)) {
        setQuotes(data);
      } else {
        setQuotes(FALLBACK_QUOTES);
      }
    } catch (error) {
      console.error('Error fetching quotes:', error);
      setQuotes(FALLBACK_QUOTES);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const nextQuote = () => {
    setCurrentIndex((prev) => (prev + 1) % quotes.length);
  };

  const shareQuote = () => {
    const text = `"${quotes[currentIndex].q}" - ${quotes[currentIndex].a}`;
    if (navigator.share) {
      navigator.share({
        title: 'Motivation',
        text: text,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Quote copied to clipboard!');
    }
  };

  const currentQuote = quotes[currentIndex];

  return (
    <div className="pb-24 pt-4 md:pt-20 px-6 max-w-2xl mx-auto flex flex-col min-h-[80vh] justify-center">
      <header className="mb-12 text-center">
        <div className="inline-block p-4 bg-indigo-500/10 rounded-3xl mb-4">
          <QuoteIcon className="w-8 h-8 text-indigo-500" />
        </div>
        <h1 className="text-3xl font-black text-white">Daily Motivation</h1>
        <p className="text-slate-400">Fuel your workout with wisdom</p>
      </header>

      <div className="relative min-h-[300px] flex items-center justify-center">
        {loading ? (
          <div className="flex flex-col items-center">
            <RefreshCw className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Fetching Inspiration...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1, y: -20 }}
              className="bg-slate-800 border border-slate-700 p-8 md:p-12 rounded-[2rem] shadow-2xl relative"
            >
              <QuoteIcon className="absolute top-6 left-6 w-8 h-8 text-slate-700 -z-0" />
              <p className="text-2xl md:text-3xl font-bold text-white mb-8 leading-tight relative z-10 italic">
                {currentQuote.q}
              </p>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-indigo-400 font-black text-sm uppercase tracking-widest">— {currentQuote.a}</p>
                </div>
                <button 
                  onClick={shareQuote}
                  className="p-3 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-2xl transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {!loading && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={nextQuote}
            className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-black transition-all shadow-xl shadow-indigo-600/20"
          >
            <RefreshCw className="w-5 h-5" />
            Next Quote
          </button>
        </div>
      )}
    </div>
  );
};

export default QuotesScreen;
