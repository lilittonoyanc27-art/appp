import { useState, useEffect } from 'react';
import { AppLanguage, UserProgress } from './types';
import { UI_TEXTS } from './data';
import Header from './Header';
import TheorySection from './TheorySection';
import VocabSection from './VocabSection';
import SpeakGameSection from './SpeakGameSection';
import ListenGameSection from './ListenGameSection';
import PuzzleGameSection from './PuzzleGameSection';
import { BookOpen, Layers, Mic, Headphones, Puzzle as PuzzleIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Use Armenian (hy) exclusively as requested
  const [language, setLanguage] = useState<AppLanguage>('hy');

  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('es_trainer_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse progress', e);
      }
    }
    return {
      score: 0,
      streak: 0,
      completedCategories: []
    };
  });

  const [activeTab, setActiveTab] = useState<'theory' | 'vocab' | 'speak' | 'listen' | 'puzzle'>('theory');

  // Persist settings whenever custom parameters toggle
  useEffect(() => {
    localStorage.setItem('es_trainer_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('es_trainer_progress', JSON.stringify(progress));
  }, [progress]);

  const texts = UI_TEXTS[language];

  // Navigation tabs configuration descriptor
  const tabs = [
    { id: 'theory', label: texts.theoryTab, icon: BookOpen },
    { id: 'vocab', label: texts.vocabTab, icon: Layers },
    { id: 'speak', label: texts.pronounceTab, icon: Mic },
    { id: 'listen', label: texts.listenTab, icon: Headphones },
    { id: 'puzzle', label: texts.puzzleTab, icon: PuzzleIcon },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-orange-400 to-yellow-300 bg-fixed text-slate-900 font-sans pb-16 pt-2 antialiased" id="app-root-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP STATUS HEADER PANEL */}
        <Header 
          language={language} 
          setLanguage={setLanguage} 
          progress={progress} 
        />

        {/* PRIMARY ADAPTIVE SUB-NAV BAR */}
        <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-2 rounded-2xl shadow-xl mb-8 flex flex-col md:flex-row gap-2 relative z-10 overflow-hidden" id="primary-navigation-tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-nav-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-grow md:flex-initial flex items-center justify-center gap-2.5 px-4.5 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer relative ${
                  isActive
                    ? 'text-white bg-white/35 border border-white/20 shadow-md scale-[1.01]'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {/* 3D sliding capsule selection indicator */}
                {isActive && (
                  <motion.div
                    layoutId="active-tab-nav-pill"
                    className="absolute inset-0 bg-white/20 rounded-xl border border-white/10 -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-white/60'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ACTIVE GAME PLAYGROUND MODULE WITH TAB FADES */}
        <main className="relative min-h-[450px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="absolute w-full"
            >
              {activeTab === 'theory' && <TheorySection language={language} />}
              {activeTab === 'vocab' && <VocabSection language={language} />}
              {activeTab === 'speak' && (
                <SpeakGameSection 
                  language={language} 
                  progress={progress} 
                  setProgress={setProgress} 
                />
              )}
              {activeTab === 'listen' && (
                <ListenGameSection 
                  language={language} 
                  progress={progress} 
                  setProgress={setProgress} 
                />
              )}
              {activeTab === 'puzzle' && (
                <PuzzleGameSection 
                  language={language} 
                  progress={progress} 
                  setProgress={setProgress} 
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

      </div>
    </div>
  );
}
