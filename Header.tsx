import { AppLanguage, UserProgress } from './types';
import { UI_TEXTS } from './data';
import { Award, Flame, Globe } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  progress: UserProgress;
}

export default function Header({ language, setLanguage, progress }: HeaderProps) {
  const texts = UI_TEXTS[language];

  // Calculate user level based on score
  const getLevel = (score: number) => {
    if (score < 50) return texts.levels[0];
    if (score < 150) return texts.levels[1];
    if (score < 300) return texts.levels[2];
    return texts.levels[3];
  };

  return (
    <header className="bg-white/20 backdrop-blur-xl border border-white/30 text-white rounded-3xl shadow-2xl p-6 mb-8 mt-4 overflow-hidden relative" id="app-header">
      {/* Decorative decorative background elements */}
      <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute left-1/3 bottom-0 w-44 h-44 bg-yellow-400/20 rounded-full blur-2xl -mb-10 pointer-events-none" />

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <div>
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-2 bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest uppercase border border-white/20 shadow-sm"
          >
            🇪🇸 Aprende Español
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-sans font-black tracking-tight drop-shadow-sm text-white"
          >
            {texts.appName}
          </motion.h1>
          <p className="text-white/90 text-sm md:text-base mt-2 font-medium max-w-xl leading-relaxed drop-shadow-sm">
            {texts.tagline}
          </p>
        </div>

        <div className="flex flex-wrap md:flex-row items-center gap-4 bg-white/15 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 w-full sm:w-auto justify-around shadow-xl">
          {/* Study Direction indicator (Armenian to Spanish) */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-[10px] text-amber-200 font-mono font-bold uppercase tracking-wider flex items-center gap-1">
              <Globe className="w-3 h-3" /> {language === 'ru' ? 'Язык обучения:' : 'Ուսուցման լեզուն՝'}
            </span>
            <div className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-bold text-white tracking-wide">
              🇦🇲 Հայերեն ➔ 🇪🇸 Իսպաներեն
            </div>
          </div>

          <div className="w-px h-10 bg-white/20 hidden sm:block" />

          {/* Points Counter */}
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="bg-yellow-400 text-amber-950 p-2.5 rounded-xl shadow-inner flex items-center justify-center"
            >
              <Award className="w-6 h-6 stroke-[2.5]" />
            </motion.div>
            <div>
              <div className="text-2xl font-black font-sans leading-none text-yellow-300">
                {progress.score}
              </div>
              <div className="text-[10px] text-amber-100 uppercase font-mono font-bold tracking-wider">
                {texts.score}
              </div>
            </div>
          </div>

          <div className="w-px h-10 bg-white/20 hidden sm:block" />

          {/* Streak Counter */}
          <div className="flex items-center gap-3" title={texts.streakTooltip}>
            <motion.div 
              whileHover={{ scale: 1.1 }}
              animate={progress.streak > 0 ? { scale: [1, 1.15, 1] } : {}}
              transition={{ repeat: Infinity, repeatDelay: 3 }}
              className={`p-2.5 rounded-xl flex items-center justify-center ${
                progress.streak > 0 ? 'bg-red-500 text-white shadow-lg' : 'bg-white/10 text-white/40'
              }`}
            >
              <Flame className="w-6 h-6 stroke-[2.5]" />
            </motion.div>
            <div>
              <div className="text-2xl font-black font-sans leading-none text-red-100">
                {progress.streak}
              </div>
              <div className="text-[10px] text-amber-100 uppercase font-mono font-bold tracking-wider">
                {texts.streak}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Level status footer */}
      <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-amber-100 relative z-10 gap-2">
        <div className="flex items-center gap-2">
          <span className="opacity-85">{texts.levelStatus}</span>
          <span className="font-bold bg-white/20 px-3 py-1 rounded-full text-white text-semibold tracking-wide shadow-sm flex items-center gap-1.5">
            🌟 {getLevel(progress.score)}
          </span>
        </div>
        <div className="text-[11px] font-mono tracking-wide opacity-80 select-none">
          🇪🇸 ¡Aprende rápido con juegos atractivos!
        </div>
      </div>
    </header>
  );
}
