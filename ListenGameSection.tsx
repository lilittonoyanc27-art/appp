import { useState, useEffect } from 'react';
import { AppLanguage, UserProgress, WordItem } from './types';
import { VOCABULARY_ITEMS, UI_TEXTS } from './data';
import { speakSpanish } from './audio';
import { Volume2, CheckCircle, AlertCircle, Sparkles, Headphones, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ListenGameSectionProps {
  language: AppLanguage;
  progress: UserProgress;
  setProgress: (prog: UserProgress) => void;
}

export default function ListenGameSection({ language, progress, setProgress }: ListenGameSectionProps) {
  const texts = UI_TEXTS[language];
  const [currentWord, setCurrentWord] = useState<WordItem | null>(null);
  const [options, setOptions] = useState<WordItem[]>([]);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Initialize a new round
  const startNewRound = () => {
    if (VOCABULARY_ITEMS.length < 4) return;

    // Pick a random word
    const randTargetIndex = Math.floor(Math.random() * VOCABULARY_ITEMS.length);
    const target = VOCABULARY_ITEMS[randTargetIndex];

    // Pick 3 random distractors from other items
    const rest = VOCABULARY_ITEMS.filter((item) => item.id !== target.id);
    const distractors: WordItem[] = [];
    while (distractors.length < 3 && rest.length > 0) {
      const idx = Math.floor(Math.random() * rest.length);
      distractors.push(rest[idx]);
      rest.splice(idx, 1);
    }

    // Shuffle options
    const allOptions = [target, ...distractors].sort(() => Math.random() - 0.5);

    setCurrentWord(target);
    setOptions(allOptions);
    setSelectedWordId(null);
    setHasAnswered(false);
    setIsCorrect(false);

    // Auto play audio after short delay so user receives acoustic cue
    setTimeout(() => {
      triggerAudio(target.spanish);
    }, 400);
  };

  useEffect(() => {
    startNewRound();
  }, []);

  const triggerAudio = async (textStr: string) => {
    setIsPlayingAudio(true);
    await speakSpanish(textStr, 0.85); // 0.85 level speed is comfortable
    setIsPlayingAudio(false);
  };

  const handleSelectOption = (item: WordItem) => {
    if (hasAnswered || !currentWord) return;

    const answerIsCorrect = item.id === currentWord.id;
    setSelectedWordId(item.id);
    setHasAnswered(true);
    setIsCorrect(answerIsCorrect);

    if (answerIsCorrect) {
      setProgress({
        ...progress,
        score: progress.score + 10,
        streak: progress.streak + 1
      });
    } else {
      setProgress({
        ...progress,
        streak: 0 // Reset streak on error
      });
    }
  };

  if (!currentWord) {
    return <div className="text-center p-12">Loading game...</div>;
  }

  return (
    <section className="bg-white/20 backdrop-blur-xl rounded-[32px] p-6 md:p-8 shadow-2xl border border-white/30 text-white animate-fadeIn" id="listen-game-section">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-white/30 text-white p-3 rounded-2xl shadow-lg border border-white/25">
          <Headphones className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-white leading-tight drop-shadow-sm">
            {texts.listenTab}
          </h2>
          <p className="text-sm text-white/80 font-semibold">
            {language === 'ru' ? 'Слушайте произношение и сопоставляйте перевод' : 'Լսեք արտասանությունը և ընտրեք թարգմանությունը'}
          </p>
        </div>
      </div>

      <p className="text-white bg-white/15 backdrop-blur-sm mb-8 leading-relaxed max-w-3xl p-4 rounded-xl border border-white/20 text-sm md:text-base shadow-inner">
        {texts.listenIntro}
      </p>

      {/* Main active gameplay board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
        
        {/* LEFT COLUMN: Huge play button and audio indicator */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-white/10 border border-white/20 backdrop-blur-md rounded-3xl min-h-[220px] shadow-lg">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => triggerAudio(currentWord.spanish)}
            className={`w-28 h-28 ${
              isPlayingAudio 
                ? 'bg-gradient-to-tr from-pink-500 to-rose-600 shadow-pink-500/30' 
                : 'bg-white text-orange-600 hover:text-white hover:bg-orange-500 shadow-md border border-orange-100'
            } rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-all relative`}
            title={texts.playPronunciation}
            id="listen-trigger-audio-btn"
          >
            {/* Spinning radar lines when playing */}
            {isPlayingAudio && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-20 pointer-events-none" />
            )}
            <Volume2 className={`w-12 h-12 stroke-[2.2] ${isPlayingAudio ? 'text-white' : ''}`} />
          </motion.button>
          
          <span className="text-xs font-black text-white/80 mt-4 uppercase tracking-wider">
            {isPlayingAudio ? texts.listeningActive : texts.playPronunciation}
          </span>
        </div>

        {/* RIGHT COLUMN: Multiple options */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {options.map((option) => {
              const isSelected = selectedWordId === option.id;
              const isOptionCorrect = option.id === currentWord.id;
              
              let btnStyle = 'bg-white/85 text-slate-800 border-white/40 hover:bg-white hover:border-white shadow-md';
              let badge = null;

              if (hasAnswered) {
                if (isOptionCorrect) {
                  // highlight actual correct answer
                  btnStyle = 'bg-emerald-500/25 border-emerald-400 text-white font-bold ring-2 ring-emerald-500/30 shadow-inner backdrop-blur-md';
                  badge = <CheckCircle className="w-5 h-5 text-emerald-300" />;
                } else if (isSelected) {
                  // highlight selected wrong answer
                  btnStyle = 'bg-rose-500/35 border-rose-300 text-white font-bold ring-2 ring-rose-500/35 shadow-inner backdrop-blur-md';
                  badge = <AlertCircle className="w-5 h-5 text-rose-300" />;
                } else {
                  // dim other answers
                  btnStyle = 'bg-white/20 border-white/10 text-white/50 opacity-55 backdrop-blur-sm pointer-events-none';
                }
              }

              return (
                <motion.button
                  whileHover={!hasAnswered ? { scale: 1.02 } : {}}
                  whileTap={!hasAnswered ? { scale: 0.98 } : {}}
                  key={option.id}
                  id={`option-${option.id}`}
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(option)}
                  className={`p-4 md:p-5 text-left rounded-2xl border transition-all text-sm md:text-base font-bold flex items-center justify-between cursor-pointer ${btnStyle}`}
                >
                  <span className="font-semibold uppercase font-sans tracking-wide">
                    {option.translation[language]}
                  </span>
                  {badge}
                </motion.button>
              );
            })}
          </div>

          {/* Feedback & Navigation section */}
          <div className="h-16 mt-2 relative">
            <AnimatePresence>
              {hasAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 shadow-lg text-white"
                >
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <span className="flex items-center gap-1.5 text-xs text-white font-extrabold bg-emerald-550/30 border border-emerald-400/20 px-3 py-1 rounded-full uppercase tracking-wide">
                        <Sparkles className="w-3.5 h-3.5 fill-white/10" /> {texts.perfect}!
                      </span>
                    ) : (
                      <span className="text-xs text-white font-extrabold bg-rose-550/30 border border-rose-400/20 px-3 py-1 rounded-full uppercase tracking-wide">
                        Oops!
                      </span>
                    )}
                    <span className="text-xs font-semibold text-white/90">
                      {isCorrect 
                        ? (language === 'ru' ? 'Правильно! +10 очков' : 'Ճիշտ է: +10 միավոր')
                        : `${language === 'ru' ? 'Верный ответ:' : 'Ճիշտ պատասխանն էր՝'} "${currentWord.translation[language]}"`
                      }
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startNewRound}
                    id="listen-next-btn"
                    className="flex items-center gap-1 px-4 py-2 bg-orange-600 text-white hover:bg-orange-700 text-xs font-bold rounded-xl shadow-md cursor-pointer border border-white/10"
                  >
                    <span>{texts.nextBtn}</span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
