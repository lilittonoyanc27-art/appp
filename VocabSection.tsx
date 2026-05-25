import React, { useState } from 'react';
import { AppLanguage, WordItem } from './types';
import { VOCABULARY_ITEMS, UI_TEXTS } from './data';
import { speakSpanish } from './audio';
import { Tag, Volume2, ArrowLeft, ArrowRight, Layers, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VocabSectionProps {
  language: AppLanguage;
}

export default function VocabSection({ language }: VocabSectionProps) {
  const texts = UI_TEXTS[language];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: texts.categories.all },
    { id: 'family', label: texts.categories.family },
    { id: 'shopping', label: texts.categories.shopping },
    { id: 'fruits', label: texts.categories.fruits },
    { id: 'greetings', label: texts.categories.greetings },
  ];

  const filteredWords = VOCABULARY_ITEMS.filter(
    (item) => selectedCategory === 'all' || item.category === selectedCategory
  );

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handlePlaySound = async (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering flip state
    setPlayingId(id);
    await speakSpanish(text, 0.9);
    setPlayingId(null);
  };

  return (
    <section className="bg-white/20 backdrop-blur-xl rounded-[32px] p-6 md:p-8 shadow-2xl border border-white/30 text-white animate-fadeIn" id="vocab-section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-white/30 text-white p-3 rounded-2xl shadow-lg border border-white/25">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white leading-tight drop-shadow-sm">
              {texts.vocabTab}
            </h2>
            <p className="text-sm text-white/80 font-semibold">
              {language === 'ru' ? 'Тематические карточки слов с озвучкой' : 'Թեմատիկ բառային քարտեր ձայնով'}
            </p>
          </div>
        </div>

        {/* Categories Scroller */}
        <div className="flex bg-white/10 p-1.5 rounded-2xl gap-1.5 overflow-x-auto w-full md:w-auto max-w-full scrollbar-none border border-white/15 backdrop-blur-md shadow-inner">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`cat-btn-${cat.id}`}
              onClick={() => {
                setSelectedCategory(cat.id);
                setFlippedCards({}); // Reset card flips when category changes
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-white text-orange-600 shadow-lg border border-white/10'
                  : 'text-white/85 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of 3D Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredWords.map((item) => {
            const isFlipped = flippedCards[item.id] || false;
            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -4 }}
                key={item.id}
                id={`vocab-card-${item.id}`}
                onClick={() => toggleFlip(item.id)}
                className="h-64 cursor-pointer relative group perspective-1000 select-none pb-1"
              >
                {/* Visual Card component styled for perspective 3D effect */}
                <div
                  className={`w-full h-full duration-500 preserve-3d relative rounded-3xl shadow-sm hover:shadow-lg transition-transform border border-white/10 ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  
                  {/* FRONT SIDE (Spanish, Phonetics) */}
                  <div className="absolute w-full h-full backface-hidden rounded-3xl bg-white/80 border border-white/40 p-6 flex flex-col justify-between overflow-hidden shadow-lg backdrop-blur-md">
                    {/* Corner badge category */}
                    <div className="absolute right-0 top-0 bg-orange-550/10 text-orange-600 text-[9px] font-black uppercase px-3 py-1.5 rounded-bl-2xl rounded-tr-3xl tracking-wider">
                      {item.category}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wide">
                      <Tag className="w-3.5 h-3.5 text-orange-500" />
                      <span>Español</span>
                    </div>

                    <div className="my-auto text-center flex flex-col items-center">
                      <h3 className="text-3xl font-black text-slate-800 font-sans tracking-tight">
                        {item.spanish}
                      </h3>
                      <p className="text-xs font-bold text-orange-700 mt-2 font-mono bg-orange-500/10 px-2.5 py-1 rounded-full">
                        {item.phonetics}
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-bold tracking-tight inline-flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" /> {language === 'ru' ? 'Перевести' : 'Թարգմանել'}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        id={`vocab-play-btn-${item.id}`}
                        onClick={(e) => handlePlaySound(item.spanish, item.id, e)}
                        className={`p-2.5 bg-orange-500 text-white hover:bg-orange-600 shadow-md rounded-2xl cursor-pointer`}
                        title={texts.playPronunciation}
                      >
                        <Volume2 className="w-4 h-4 stroke-[2.5]" />
                      </motion.button>
                    </div>
                  </div>

                  {/* BACK SIDE (Translation & Example sentence) */}
                  <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-orange-500/90 to-red-600/90 text-white p-6 flex flex-col justify-between overflow-hidden border border-white/20 backdrop-blur-xl shadow-lg">
                    <div className="flex items-center gap-1.5 text-xs text-amber-100 font-bold uppercase tracking-wide">
                      <span>{language === 'ru' ? 'Перевод' : 'Թարգմանություն'}</span>
                    </div>

                    <div className="flex-grow flex flex-col justify-center py-2 text-white">
                      <h4 className="text-2xl font-black tracking-tight mb-2">
                        {item.translation[language]}
                      </h4>
                      <div className="w-8 h-0.5 bg-white/30 my-2 rounded-full" />
                      
                      {/* Example sentence */}
                      <p className="text-xs text-amber-50 italic line-clamp-2 leading-relaxed bg-black/15 p-2 rounded-xl mt-1 border border-white/5 font-medium">
                        " {item.example} "
                      </p>
                      <p className="text-[10px] text-amber-200 mt-1 pl-1 font-sans line-clamp-1 opacity-90">
                        {item.exampleTranslation[language]}
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-amber-100 font-bold">
                      <span className="flex items-center gap-1">
                        <ArrowLeft className="w-3 h-3" /> {language === 'ru' ? 'Назад' : 'Ետ'}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        id={`vocab-back-play-btn-${item.id}`}
                        onClick={(e) => handlePlaySound(item.spanish, `${item.id}_back`, e)}
                        className="p-2 bg-white/20 hover:bg-white text-white hover:text-orange-600 rounded-xl cursor-pointer"
                        title={texts.playPronunciation}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>

                  </div>

                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </section>
  );
}
