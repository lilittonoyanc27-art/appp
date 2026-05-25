import { useState, useEffect } from 'react';
import { AppLanguage, UserProgress } from './types';
import { speakSpanish } from './audio';
import { 
  Puzzle, 
  RefreshCw, 
  Volume2, 
  Check, 
  Sparkles, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  Layers, 
  Smile, 
  Grid,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PuzzleDefinition {
  id: string;
  spanish: string;
  phonetics: string;
  translation: {
    ru: string;
    hy: string;
  };
  example: string;
  exampleTranslation: {
    ru: string;
    hy: string;
  };
  imageUrl: string;
  category: string;
}

// Beautiful Spanish themed vocabulary items for Jigsaw puzzle
const PUZZLES: PuzzleDefinition[] = [
  {
    id: 'puz_perro',
    spanish: 'el perro',
    phonetics: '[էլ պեռռո]',
    translation: {
      ru: 'собака',
      hy: 'շուն'
    },
    example: 'El perro alegre corre en la playa.',
    exampleTranslation: {
      ru: 'Веселая собака бегает по пляжу.',
      hy: 'Ուրախ շունը վազում է լողափում:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&auto=format&fit=crop&q=80',
    category: 'animals'
  },
  {
    id: 'puz_gato',
    spanish: 'el gato',
    phonetics: '[էլ գատո]',
    translation: {
      ru: 'кошка / кот',
      hy: 'կատու'
    },
    example: 'El gato duerme pacíficamente bajo el sol.',
    exampleTranslation: {
      ru: 'Кот мирно спит под солнцем.',
      hy: 'Կատուն խաղաղ քնում է արևի տակ:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=80',
    category: 'animals'
  },
  {
    id: 'puz_guitarra',
    spanish: 'la guitarra',
    phonetics: '[լա գիտառռա]',
    translation: {
      ru: 'гитара',
      hy: 'կիթառ'
    },
    example: 'Ella toca la guitarra española muy bien.',
    exampleTranslation: {
      ru: 'Она очень хорошо играет на испанской гитаре.',
      hy: 'Նա շատ լավ նվագում է իսպանական կիթառ:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    category: 'culture'
  },
  {
    id: 'puz_manzana',
    spanish: 'la manzana',
    phonetics: '[լա մանսանա]',
    translation: {
      ru: 'яблоко',
      hy: 'խնձոր'
    },
    example: 'Me gusta comer una manzana roja dulce.',
    exampleTranslation: {
      ru: 'Мне нравится есть сладкое красное яблоко.',
      hy: 'Ինձ դուր է գալիս ուտել քաղցր կարմիր խնձոր:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop&q=80',
    category: 'fruits'
  },
  {
    id: 'puz_fresa',
    spanish: 'la fresa',
    phonetics: '[լա ֆռեսա]',
    translation: {
      ru: 'клубника',
      hy: 'ելակ'
    },
    example: 'Esta fresa madura es muy sabrosa.',
    exampleTranslation: {
      ru: 'Эта спелая клубника очень вкусная.',
      hy: 'Այս հասած ելակը շատ համեղ է:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&auto=format&fit=crop&q=80',
    category: 'fruits'
  },
  {
    id: 'puz_playa',
    spanish: 'la playa',
    phonetics: '[լա պլայա]',
    translation: {
      ru: 'пляж',
      hy: 'լողափ'
    },
    example: 'La playa de España tiene arena fina y dorada.',
    exampleTranslation: {
      ru: 'Испанский пляж имеет мелкий золотистый песок.',
      hy: 'Իսպանիայի լողափն ունի մանր ու ոսկեգույն ավազ:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80',
    category: 'nature'
  },
  {
    id: 'puz_sol',
    spanish: 'el sol',
    phonetics: '[էլ սոլ]',
    translation: {
      ru: 'солнце',
      hy: 'արև'
    },
    example: 'El sol brilla intensamente por la mañana.',
    exampleTranslation: {
      ru: 'Солнце ярко светит по утрам.',
      hy: 'Առավոտյան արևը վառ շողում է:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1502481851512-e9e2529bbbf9?w=600&auto=format&fit=crop&q=80',
    category: 'nature'
  },
  {
    id: 'puz_sandia',
    spanish: 'la sandía',
    phonetics: '[լա սանդիա]',
    translation: {
      ru: 'арбуз',
      hy: 'ձմերուկ'
    },
    example: 'Comemos sandía fría en los días calurosos.',
    exampleTranslation: {
      ru: 'Мы едим холодный арбуз в жаркие дни.',
      hy: 'Շոգ օրերին մենք սառը ձմերուկ ենք ուտում:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=80',
    category: 'fruits'
  },
  {
    id: 'puz_limon',
    spanish: 'el limón',
    phonetics: '[էլ լիմոն]',
    translation: {
      ru: 'лимон',
      hy: 'կիտրոն'
    },
    example: 'El limón es bastante amarillo y ácido.',
    exampleTranslation: {
      ru: 'Лимон довольно желтый и кислый.',
      hy: 'Կիտրոնը բավականին դեղին է և թթու:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=600&auto=format&fit=crop&q=80',
    category: 'fruits'
  },
  {
    id: 'puz_sagrada',
    spanish: 'la Sagrada Familia',
    phonetics: '[լա սագրադա ֆամիլիա]',
    translation: {
      ru: 'Саграда Фамилия',
      hy: 'Սագրադա Ֆամիլիա'
    },
    example: 'La Sagrada Familia maravillosa está en Barcelona.',
    exampleTranslation: {
      ru: 'Замечательная Саграда Фамилия находится в Барселоне.',
      hy: 'Հրաշալի Սագրադա Ֆամիլիան գտնվում է Բարսելոնայում:'
    },
    imageUrl: 'https://images.unsplash.com/photo-1583779457094-0eba34a4a041?w=600&auto=format&fit=crop&q=80',
    category: 'culture'
  }
];

interface PuzzleTile {
  id: string;
  correctIndex: number;
  currentIndex: number;
}

interface PuzzleGameSectionProps {
  language: AppLanguage;
  progress: UserProgress;
  setProgress: (prog: UserProgress) => void;
}

export default function PuzzleGameSection({ language, progress, setProgress }: PuzzleGameSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePuzzle = PUZZLES[activeIndex];

  const [gridSize, setGridSize] = useState<3 | 4>(3); // 3x3 or 4x4 options
  const [tiles, setTiles] = useState<PuzzleTile[]>([]);
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  
  const [isSolved, setIsSolved] = useState(false);
  const [movesCount, setMovesCount] = useState(0);
  const [showNumbers, setShowNumbers] = useState(true); // Hint overlays
  const [showSample, setShowSample] = useState(false); // Quick target helper model

  // Audio trigger
  const playWordAudio = () => {
    if (activePuzzle) {
      speakSpanish(activePuzzle.spanish, 0.9);
    }
  };

  // Generate shuffled items ensuring it is solved-free at start
  const startNewPuzzle = (index: number, size: number) => {
    const total = size * size;
    const initialTiles = Array.from({ length: total }, (_, idx) => ({
      id: `tile-${idx}`,
      correctIndex: idx,
      currentIndex: idx,
    }));

    let scrambled = [...initialTiles];
    let isShuffled = false;
    let fallbackLimit = 0;

    while (!isShuffled && fallbackLimit < 150) {
      scrambled.sort(() => Math.random() - 0.5);
      
      // Update theoretical positions based on shuffled array index
      scrambled = scrambled.map((tile, currentIdx) => ({
        ...tile,
        currentIndex: currentIdx,
      }));

      // Find misplaced ratio
      const misplaced = scrambled.filter(t => t.currentIndex !== t.correctIndex).length;
      
      // We want at least 70% of tiles out of order to ensure puzzle challenge!
      if (misplaced >= Math.floor(total * 0.7)) {
        isShuffled = true;
      }
      fallbackLimit++;
    }

    setTiles(scrambled);
    setSelectedTileId(null);
    setIsSolved(false);
    setMovesCount(0);
    setShowSample(false);
  };

  // Trigger setup on puzzle or grid size change
  useEffect(() => {
    startNewPuzzle(activeIndex, gridSize);
  }, [activeIndex, gridSize]);

  // Click on tile to select or swap
  const handleTileClick = (clickedId: string) => {
    if (isSolved) return;

    if (selectedTileId === null) {
      setSelectedTileId(clickedId);
    } else {
      // If clicked the same tile, deselect it
      if (selectedTileId === clickedId) {
        setSelectedTileId(null);
        return;
      }

      // Swap tiles
      const newTiles = tiles.map(tile => {
        if (tile.id === selectedTileId) {
          const clickedTile = tiles.find(t => t.id === clickedId);
          return { ...tile, currentIndex: clickedTile!.currentIndex };
        }
        if (tile.id === clickedId) {
          const selectedTile = tiles.find(t => t.id === selectedTileId);
          return { ...tile, currentIndex: selectedTile!.currentIndex };
        }
        return tile;
      });

      // Update state
      setTiles(newTiles);
      setSelectedTileId(null);
      setMovesCount(p => p + 1);

      // Verify solve state
      const solved = newTiles.every(tile => tile.currentIndex === tile.correctIndex);
      if (solved) {
        setIsSolved(true);
        speakSpanish(activePuzzle.spanish, 0.9);
        
        // Increase progress reward
        const scoreBonus = gridSize === 3 ? 15 : 25;
        setProgress({
          ...progress,
          score: progress.score + scoreBonus,
          streak: progress.streak + 1
        });
      }
    }
  };

  // Navigators for puzzle sets
  const goNextPuzzle = () => {
    const nextIdx = (activeIndex + 1) % PUZZLES.length;
    setActiveIndex(nextIdx);
  };

  const goPrevPuzzle = () => {
    const prevIdx = (activeIndex - 1 + PUZZLES.length) % PUZZLES.length;
    setActiveIndex(prevIdx);
  };

  const handleRestart = () => {
    startNewPuzzle(activeIndex, gridSize);
  };

  return (
    <section className="bg-white/20 backdrop-blur-xl rounded-[32px] p-6 md:p-8 shadow-2xl border border-white/30 text-white animate-fadeIn" id="image-puzzle-section">
      
      {/* HEADER ROW */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500/30 text-amber-200 p-3 rounded-2xl shadow-lg border border-white/25">
            <Puzzle className="w-6 h-6 text-amber-200" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white leading-tight drop-shadow-sm">
              {language === 'ru' ? 'Собери Картинку' : 'Հավաքիր Պատկերը'}
            </h2>
            <p className="text-sm text-yellow-100 font-semibold">
              {language === 'ru' 
                ? 'Собирайте фотографии испанских слов из кусочков!' 
                : 'Հավաքեք իսպաներեն բառերի լուսանկարները մասնիկներից:'}
            </p>
          </div>
        </div>

        {/* Action Controls top panel */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Difficulty Level Toggles */}
          <div className="flex bg-white/10 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setGridSize(3)}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1 ${
                gridSize === 3 
                  ? 'bg-amber-400 text-slate-900 shadow-md transform scale-105' 
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>{language === 'ru' ? 'Легко (3x3)' : 'Հեշտ (3x3)'}</span>
            </button>
            <button
              onClick={() => setGridSize(4)}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1 ${
                gridSize === 4 
                  ? 'bg-amber-400 text-slate-900 shadow-md transform scale-105' 
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{language === 'ru' ? 'Сложно (4x4)' : 'Դժվար (4x4)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* QUICK DESCRIPTION */}
      <p className="text-white bg-white/15 backdrop-blur-sm mb-6 leading-relaxed max-w-3xl p-4 rounded-2xl border border-white/20 text-sm md:text-base shadow-inner">
        {language === 'ru'
          ? 'Нажмите на кусочек пазла, а затем на другой, чтобы поменять их местами. Когда картинка соберется правильно, вы услышите испанское произношение!'
          : 'Սեղմեք пазл-ի կտորի վրա, իսկ հետո մեկ այլ կտորի վրա՝ դրանց տեղերով փոխելու համար։ Երբ պատկերը ճիշտ դասավորվի, կլսեք իսպաներեն ճիշտ արտասանությունը:'}
      </p>

      {/* MULTI VIEWS PANEL: GRID SELECTOR */}
      <div className="flex items-center justify-between bg-white/10 border border-white/10 rounded-2xl p-3 mb-6">
        <button 
          onClick={goPrevPuzzle}
          className="p-2 bg-white/15 hover:bg-white/30 rounded-xl transition-all text-white cursor-pointer active:scale-95"
          title="Previous Puzzle"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex-1 text-center font-black text-yellow-300 text-base flex flex-col sm:flex-row items-center justify-center gap-2">
          <span className="bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider">
            {activeIndex + 1} / {PUZZLES.length}
          </span>
          <span className="uppercase text-lg tracking-wide text-white font-sans">{activePuzzle.spanish}</span>
          <span className="text-sm font-semibold text-white/70">({activePuzzle.translation[language]})</span>
        </div>

        <button 
          onClick={goNextPuzzle}
          className="p-2 bg-white/15 hover:bg-white/30 rounded-xl transition-all text-white cursor-pointer active:scale-95"
          title="Next Puzzle"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* DETAILED INTERACTIVE BENCH AREA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT / CENTRAL COLUMN: THE PUZZLE GAME CANVAS (7 cols) */}
        <div className="lg:col-span-7 bg-white/10 backdrop-blur-md border border-white/25 rounded-[32px] p-6 shadow-2xl flex flex-col items-center justify-center relative min-h-[460px]">
          
          {/* Moves & Score indicator */}
          <div className="w-full flex justify-between items-center mb-4 text-xs font-bold text-white/90">
            <div className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/10">
              {language === 'ru' ? 'Сделано ходов: ' : 'Կատարված քայլեր՝ '}
              <span className="text-yellow-300 text-sm font-extrabold">{movesCount}</span>
            </div>

            <div className="flex gap-2">
              {/* Toggle Hint Numbers */}
              <button 
                onClick={() => setShowNumbers(!showNumbers)}
                className={`p-1.5 rounded-lg border text-white transition-all cursor-pointer flex items-center gap-1 ${
                  showNumbers ? 'bg-amber-400/25 border-amber-400' : 'bg-white/10 border-white/10 hover:bg-white/20'
                }`}
                title={language === 'ru' ? 'Показать цифры' : 'Ցուցադրել թվերը'}
              >
                {showNumbers ? <Eye className="w-4 h-4 text-amber-300" /> : <EyeOff className="w-4 h-4 text-white/70" />}
                <span className="text-[10px] font-bold hidden sm:inline">
                  {language === 'ru' ? 'Номера' : 'Թվեր'}
                </span>
              </button>
              
              {/* Peek Original Sample Button */}
              <button 
                onMouseDown={() => setShowSample(true)}
                onMouseUp={() => setShowSample(false)}
                onMouseLeave={() => setShowSample(false)}
                onTouchStart={() => setShowSample(true)}
                onTouchEnd={() => setShowSample(false)}
                className="bg-white/15 hover:bg-white/25 border border-white/15 px-3 py-1.5 rounded-lg transition-all text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                title="Hold / Tap to Peek complete image"
              >
                <HelpCircle className="w-4 h-4 text-cyan-200" />
                <span>{language === 'ru' ? 'Заглянуть' : 'Ակնարկ'}</span>
              </button>
            </div>
          </div>

          {/* INNER PUZZLE GRID BOX */}
          <div className="w-full max-w-[340px] md:max-w-[360px] aspect-square relative bg-slate-900/60 rounded-3xl overflow-hidden border-4 border-white/20 shadow-xl">
            
            {/* If Solved, show the full complete lovely image inside */}
            <AnimatePresence mode="wait">
              {isSolved ? (
                <motion.div
                  key="solved-fully"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-10"
                >
                  <img 
                    src={activePuzzle.imageUrl} 
                    alt={activePuzzle.spanish}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/25 backdrop-blur-[1px] flex flex-col items-center justify-center text-center p-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, rotate: 360 }}
                      className="bg-emerald-500 text-white p-4 rounded-full shadow-2xl border-4 border-white mb-2"
                    >
                      <Sparkles className="w-8 h-8 fill-white/20" />
                    </motion.div>
                    <span className="text-xl font-black bg-gradient-to-r from-yellow-300 to-amber-200 bg-clip-text text-transparent drop-shadow-md">
                      {language === 'ru' ? 'ПОБЕДА!' : 'ՃԻՇՏ Է՛'}
                    </span>
                    <span className="text-xs font-bold text-white mt-1">
                      {gridSize === 3 ? '+15' : '+25'} {language === 'ru' ? 'очков получено!' : 'միավոր ստացվեց'}
                    </span>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Hold to Peek Image Overlay */}
            <AnimatePresence>
              {showSample && (
                <motion.img
                  key="sample-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={activePuzzle.imageUrl}
                  alt="original sample target"
                  className="absolute inset-0 w-full h-full object-cover z-20 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              )}
            </AnimatePresence>

            {/* THE PLAYING TILES GRID */}
            <div 
              className="w-full h-full grid p-1 gap-1"
              style={{
                gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
              }}
            >
              {/* Sort based on current displaying index on grid */}
              {[...tiles]
                .sort((a, b) => a.currentIndex - b.currentIndex)
                .map((tile) => {
                  const isSelected = selectedTileId === tile.id;
                  
                  // Compute background sizing percentages dynamically
                  const col = tile.correctIndex % gridSize;
                  const row = Math.floor(tile.correctIndex / gridSize);
                  
                  // Formula to find the precise fragment coordinate of initial image
                  const xPercent = gridSize > 1 ? (col / (gridSize - 1)) * 100 : 0;
                  const yPercent = gridSize > 1 ? (row / (gridSize - 1)) * 100 : 0;

                  return (
                    <motion.button
                      layout
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      key={tile.id}
                      onClick={() => handleTileClick(tile.id)}
                      className={`relative w-full h-full rounded-xl overflow-hidden cursor-pointer transition-shadow select-none group focus:outline-none ${
                        isSelected 
                          ? 'ring-4 ring-amber-400 ring-offset-2 ring-offset-slate-900 z-30 scale-95 shadow-2xl' 
                          : 'hover:opacity-90 active:scale-95'
                      }`}
                      style={{
                        backgroundImage: `url(${activePuzzle.imageUrl})`,
                        backgroundPosition: `${xPercent}% ${yPercent}%`,
                        backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
                        backgroundRepeat: 'no-repeat',
                      }}
                    >
                      {/* Hint Numbers Overlay */}
                      {showNumbers && (
                        <div className="absolute top-1.5 left-1.5 bg-slate-950/70 text-white border border-white/20 text-[9px] font-mono rounded-md px-1.5 py-0.5 pointer-events-none">
                          {tile.correctIndex + 1}
                        </div>
                      )}
                      
                      {/* Correct Position Glow dot */}
                      {tile.currentIndex === tile.correctIndex && (
                        <div className="absolute bottom-1.5 right-1.5 bg-emerald-500 w-2 h-2 rounded-full border border-white pointer-events-none shadow" />
                      )}

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>
                  );
                })}
            </div>

          </div>

          {/* SOLVED STATE EXTRA CONTROLS OR RESET BUTTONS */}
          <div className="mt-5 flex gap-3 z-20">
            <button
              onClick={handleRestart}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white hover:text-yellow-300 font-extrabold text-xs rounded-xl border border-white/10 transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 shadow-md"
              id="puzzle-restart-game-btn"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{language === 'ru' ? 'Перемешать' : 'Խառնել'}</span>
            </button>

            {isSolved && (
              <motion.button
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={goNextPuzzle}
                className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-950 font-black text-xs rounded-xl shadow-xl hover:shadow-amber-500/20 transition-all cursor-pointer flex items-center gap-1.5"
                id="puzzle-solved-next-btn"
              >
                <span>{language === 'ru' ? 'Следующая картинка' : 'Հաջորդ պատկերը'}</span>
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: LEARN AND SPANISH PRONUNCIATION STRETCH (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5 bg-white/10 border border-white/20 rounded-[32px] p-6 shadow-2xl">
          
          {/* Target Reference Info Card */}
          <div className="flex-1 flex flex-col justify-between">
            <div className="text-center sm:text-left">
              <span className="bg-amber-500/30 text-yellow-200 border border-amber-500/30 text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest select-none shadow-sm inline-block">
                🇪🇸 {activePuzzle.category.toUpperCase()}
              </span>
              
              {/* SPA WORD BLOCK */}
              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-3xl font-black text-white font-sans tracking-tight leading-none uppercase">
                    {activePuzzle.spanish}
                  </h3>
                  <p className="text-sm text-amber-200 font-mono font-bold mt-1 tracking-wide">
                    {activePuzzle.phonetics}
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={playWordAudio}
                  className="p-3 bg-white text-orange-600 hover:bg-orange-600 hover:text-white rounded-2xl shadow-xl cursor-pointer border-2 border-orange-100 transition-all flex items-center justify-center"
                  title="Listen to pronunciation"
                >
                  <Volume2 className="w-5 h-5" />
                </motion.button>
              </div>

              {/* TRANSLATION & Armenian Context */}
              <div className="mt-5 space-y-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                    {language === 'ru' ? 'Значение:' : 'Թարգմանություն՝'}
                  </span>
                  <p className="text-xl font-bold text-yellow-100">
                    {activePuzzle.translation[language]}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                    {language === 'ru' ? 'Контекст / Пример:' : 'Օրինակ նախադասություն՝'}
                  </span>
                  <p className="text-sm font-medium italic text-white/90 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/10 shadow-inner mt-1">
                    "{activePuzzle.example}"
                  </p>
                  <p className="text-xs text-yellow-100/70 mt-1.5 font-semibold">
                    {activePuzzle.exampleTranslation[language]}
                  </p>
                </div>
              </div>
            </div>

            {/* Miniature Mini target preview block */}
            <div className="mt-6 border border-white/10 p-4 rounded-2xl bg-slate-900/40 relative">
              <span className="absolute top-2 right-2 bg-slate-950/80 border border-white/10 text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-md text-white/80">
                {language === 'ru' ? 'Миниатюра' : 'Նմուշ'}
              </span>
              <div className="flex items-center gap-3">
                <img 
                  src={activePuzzle.imageUrl} 
                  alt="mini sample" 
                  className="w-14 h-14 object-cover rounded-xl border border-white/20 shadow-inner"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-xs font-bold text-white/90">
                    {language === 'ru' ? 'Образец для правильной сборки' : 'Ինչպիսին պետք է լինի պատկերը'}
                  </p>
                  <p className="text-[10px] text-white/60 font-medium">
                    {language === 'ru' ? 'Используйте её для сопоставления' : 'Օգտագործեք այն ճիշտ դասավորելու համար'}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* SCORE AND PROGRESS SUMMARY BOX */}
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/20 rounded-2xl p-4 border border-amber-500/20 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Award className="w-4 h-4 text-yellow-300" />
              <span className="text-xs font-black uppercase tracking-wider text-yellow-300">
                {language === 'ru' ? 'Ваш счет в тренировке:' : 'Ձեր Միավորները՝'}
              </span>
            </div>
            <p className="text-2xl font-black text-white leading-none">
              {progress.score} <span className="text-xs font-semibold text-white/70">{language === 'ru' ? 'Очков' : 'Միավոր'}</span>
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}
