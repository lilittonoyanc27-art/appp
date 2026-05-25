import { useState } from 'react';
import { AppLanguage } from './types';
import { PRONUNCIATION_RULES, UI_TEXTS } from './data';
import { speakSpanish } from './audio';
import { BookOpen, Volume2, Smile, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TheorySectionProps {
  language: AppLanguage;
}

export default function TheorySection({ language }: TheorySectionProps) {
  const texts = UI_TEXTS[language];
  const [selectedRuleId, setSelectedRuleId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'consonant' | 'combination'>('all');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filteredRules = PRONUNCIATION_RULES.filter(
    (rule) => filter === 'all' || rule.soundCategory === filter
  );

  const handlePlaySound = async (text: string, id: string) => {
    setPlayingId(id);
    await speakSpanish(text, 0.85);
    setPlayingId(null);
  };

  const currentRule = PRONUNCIATION_RULES.find((r) => r.id === selectedRuleId);

  return (
    <section className="bg-white/20 backdrop-blur-xl rounded-[32px] p-6 md:p-8 shadow-2xl border border-white/30 text-white animate-fadeIn" id="theory-section">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-white/30 text-white p-3 rounded-2xl shadow-lg border border-white/25">
          <BookOpen className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-white leading-tight drop-shadow-sm">
            {texts.theoryTab}
          </h2>
          <p className="text-sm text-white/80 font-semibold">
            {language === 'ru' ? 'Правила произношения испанских букв' : 'Իսպաներեն տառերի արտասանության կանոնները'}
          </p>
        </div>
      </div>

      <p className="text-white bg-white/15 backdrop-blur-sm mb-8 leading-relaxed max-w-3xl p-4 rounded-xl border border-white/20 text-sm md:text-base shadow-inner">
        {texts.theoryIntro}
      </p>

      {/* Grid splits into card list and active details drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Rule Index */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Subfilter categories */}
          <div className="flex bg-white/10 p-1 rounded-xl self-start mb-2 gap-1 border border-white/10 shadow-inner">
            <button
              id="filter-theory-all"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-orange-600 shadow-lg border border-white/10'
                  : 'text-white/85 hover:text-white hover:bg-white/5'
              }`}
            >
              {language === 'ru' ? 'Все звуки' : 'Բոլոր հնչյունները'}
            </button>
            <button
              id="filter-theory-consonants"
              onClick={() => setFilter('consonant')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === 'consonant'
                  ? 'bg-white text-orange-600 shadow-lg border border-white/10'
                  : 'text-white/85 hover:text-white hover:bg-white/5'
              }`}
            >
              {language === 'ru' ? 'Согласные' : 'Բաղաձայններ'}
            </button>
            <button
              id="filter-theory-combinations"
              onClick={() => setFilter('combination')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === 'combination'
                  ? 'bg-white text-orange-600 shadow-lg border border-white/10'
                  : 'text-white/85 hover:text-white hover:bg-white/5'
              }`}
            >
              {language === 'ru' ? 'Сочетания' : 'Կապակցություններ'}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-y-auto max-h-[480px] pr-1 scrollbar-thin">
            <AnimatePresence mode="popLayout">
              {filteredRules.map((rule) => {
                const isActive = selectedRuleId === rule.id;
                return (
                  <motion.button
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ scale: 1.03 }}
                    key={rule.id}
                    id={`rule-btn-${rule.id}`}
                    onClick={() => setSelectedRuleId(rule.id)}
                    className={`p-4 rounded-2xl flex flex-col items-center justify-center text-center border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white border-white text-rose-600 shadow-xl scale-[1.02] ring-3 ring-white/20'
                        : 'bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 hover:border-white/50 shadow-lg'
                    }`}
                  >
                    <span className={`text-2xl md:text-3xl font-black font-sans mb-1 ${isActive ? 'text-rose-600' : 'text-white drop-shadow-sm'}`}>
                      {rule.letter}
                    </span>
                    <span className={`text-xs font-bold line-clamp-1 px-1 ${isActive ? 'text-slate-800' : 'text-white/90'}`}>
                      {rule.title[language]}
                    </span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT COLUMN: Rule Details Container */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {currentRule ? (
              <motion.div
                key={currentRule.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white/35 backdrop-blur-xl border border-white/35 rounded-3xl p-6 shadow-2xl flex flex-col h-full min-h-[350px]"
                id={`rule-details-${currentRule.id}`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="bg-white/35 text-slate-800 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/30 shadow-sm">
                      {currentRule.soundCategory === 'consonant' ? 'Consonante' : 'Combinación'}
                    </span>
                    <h3 className="text-3xl font-black text-white mt-3 font-sans tracking-tight drop-shadow-sm">
                      {currentRule.letter}
                    </h3>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handlePlaySound(currentRule.exampleWord, currentRule.id)}
                    className={`p-3 bg-red-500 font-bold hover:bg-red-600 text-white rounded-2xl shadow-lg shadow-red-500/25 cursor-pointer flex items-center justify-center ${
                      playingId === currentRule.id ? 'animate-pulse' : ''
                    }`}
                    title={texts.playPronunciation}
                  >
                    <Volume2 className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="text-slate-800 text-sm leading-relaxed mb-6 flex-grow">
                  <span className="font-bold text-white/90 uppercase text-[10px] tracking-widest block mb-1 drop-shadow-sm">
                    {language === 'ru' ? 'Правило' : 'Կանոն'}
                  </span>
                  <p className="bg-white/85 backdrop-blur-sm border border-white/40 p-4 rounded-xl shadow-lg text-slate-800 font-semibold leading-relaxed">
                    {currentRule.explanation[language]}
                  </p>
                </div>

                <div className="bg-white/90 border border-white/50 rounded-2xl p-4 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-red-500 tracking-wider">
                      {language === 'ru' ? 'Пример' : 'Օրինակ'}
                    </span>
                    <h4 className="text-2xl font-black text-slate-800 font-sans tracking-tight">
                      {currentRule.exampleWord}
                    </h4>
                    <p className="text-xs font-bold text-slate-500 mt-0.5 font-mono">
                      {currentRule.exampleTranslation[language]}
                    </p>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handlePlaySound(currentRule.exampleWord, `${currentRule.id}_word`)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-750 border border-slate-200 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-slate-600" />
                    <span className="text-slate-700">{texts.playPronunciation}</span>
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white/15 backdrop-blur-sm border border-dashed border-white/40 rounded-3xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[350px]">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-white mb-4 shadow-xl border border-white/20">
                  <Smile className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-black text-white font-sans drop-shadow-xs">
                  {language === 'ru' ? 'Выберите букву' : 'Ընտրեք տառը'}
                </h3>
                <p className="text-white/80 text-xs font-bold max-w-xs mt-2 leading-relaxed">
                  {language === 'ru'
                    ? 'Выберите карточку слева, чтобы открыть секреты испанского произношения и прослушать правильное звучание!'
                    : 'Ընտրեք ձախ կողմի քարտերից մեկը՝ իսպաներեն հնչողությունը և գաղտնիքները բացահայտելու համար:'}
                </p>
                <div className="text-white/40 mt-6 animate-bounce hidden lg:block">
                  <ArrowRight className="w-5 h-5 mx-auto" />
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
