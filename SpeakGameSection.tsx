import { useState, useEffect, useRef } from 'react';
import { AppLanguage, UserProgress } from './types';
import { VOCABULARY_ITEMS, UI_TEXTS } from './data';
import { speakSpanish, getSpeechRecognition } from './audio';
import { Mic, MicOff, Volume2, CheckCircle2, RefreshCw, Sparkles, Smile, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SpeakGameSectionProps {
  language: AppLanguage;
  progress: UserProgress;
  setProgress: (prog: UserProgress) => void;
}

export default function SpeakGameSection({ language, progress, setProgress }: SpeakGameSectionProps) {
  const texts = UI_TEXTS[language];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [status, setStatus] = useState<'idle' | 'listening' | 'success' | 'failed' | 'no-match'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [manualInputValue, setManualInputValue] = useState('');
  
  // Choose words that are optimal for speaking
  const listWords = VOCABULARY_ITEMS;
  const currentWord = listWords[currentIndex];

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Instantiate SpeechRecognition
    const recognition = getSpeechRecognition();
    if (recognition) {
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'es-ES';

      recognition.onstart = () => {
        setIsListening(true);
        setStatus('listening');
        setTranscript('');
        setErrorMsg('');
      };

      recognition.onresult = (event: any) => {
        const resultText = event.results[0][0].transcript;
        setTranscript(resultText);
        evaluateSpeech(resultText);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setStatus('idle');
        if (event.error === 'not-allowed') {
          setErrorMsg(language === 'ru' ? 'Ошибка: доступ к микрофону заблокирован.' : 'Սխալ. միկրոֆոնի հասանելիությունն արգելափակված է:');
        } else {
          setErrorMsg(language === 'ru' ? 'Не удалось расслышать. Попробуйте снова!' : 'Չհաջողվեց լսել. Փորձեք նորից:');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setErrorMsg(texts.speechNotSupported);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [currentIndex, language]);

  const startListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.warn('Recognition already started:', err);
      }
    } else {
      // Manual fallback trigger
      setStatus('listening');
    }
  };

  const evaluateSpeech = (spoken: string) => {
    const cleanTarget = currentWord.spanish.toLowerCase().trim()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // strip accents for easier match
    
    // Normalise spoken output too
    const cleanSpoken = spoken.toLowerCase().trim()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ""); // remove punctuation

    const isMatch = cleanSpoken.includes(cleanTarget) || cleanTarget.includes(cleanSpoken) || distance(cleanSpoken, cleanTarget) <= 2;

    if (isMatch) {
      setStatus('success');
      // Award Points
      setProgress({
        ...progress,
        score: progress.score + 10,
        streak: progress.streak + 1
      });
    } else {
      setStatus('failed');
    }
  };

  // Levenshtein distance helper for soft matching
  const distance = (a: string, b: string): number => {
    const tmp = [];
    let i, j, alen = a.length, blen = b.length;
    if (alen === 0) return blen;
    if (blen === 0) return alen;
    for (i = 0; i <= alen; i++) tmp[i] = [i];
    for (j = 0; j <= blen; j++) tmp[0][j] = j;
    for (i = 1; i <= alen; i++) {
      for (j = 1; j <= blen; j++) {
        tmp[i][j] = Math.min(
          tmp[i - 1][j] + 1,
          tmp[i][j - 1] + 1,
          tmp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
    }
    return tmp[alen][blen];
  };

  const handlePlayWord = () => {
    speakSpanish(currentWord.spanish, 0.85);
  };

  const handleNextWord = () => {
    setTranscript('');
    setManualInputValue('');
    setStatus('idle');
    setCurrentIndex((prev) => (prev + 1) % listWords.length);
  };

  // Manual fallback simulation check
  const checkManualMatch = () => {
    const userInput = manualInputValue.toLowerCase().trim();
    const correctVal = currentWord.spanish.toLowerCase().trim();
    if (userInput === correctVal) {
      setTranscript(manualInputValue);
      setStatus('success');
      setProgress({
        ...progress,
        score: progress.score + 10,
        streak: progress.streak + 1
      });
    } else {
      setTranscript(manualInputValue);
      setStatus('failed');
    }
  };

  return (
    <section className="bg-white/20 backdrop-blur-xl rounded-[32px] p-6 md:p-8 shadow-2xl border border-white/30 text-white animate-fadeIn" id="speak-game-section">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-white/30 text-white p-3 rounded-2xl shadow-lg border border-white/25">
          <Mic className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-white leading-tight drop-shadow-sm">
            {texts.pronounceTab}
          </h2>
          <p className="text-sm text-white/80 font-semibold">
            {language === 'ru' ? 'Практика испанского произношения по микрофону' : 'Իսպաներեն արտասանության պրակտիկա միկրոֆոնով'}
          </p>
        </div>
      </div>

      <p className="text-white bg-white/15 backdrop-blur-sm mb-8 leading-relaxed max-w-3xl p-4 rounded-xl border border-white/20 text-sm md:text-base shadow-inner">
        {texts.speakIntro}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* LEFT CARD COLUMN: Current Spanish word */}
        <div className="md:col-span-7">
          <motion.div
            key={currentWord.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/35 backdrop-blur-xl border border-white/35 rounded-[32px] p-8 shadow-2xl flex flex-col items-center justify-center text-center relative"
            id={`speak-card-${currentWord.id}`}
          >
            {/* Pronunciation Badge */}
            <span className="bg-orange-500 text-white font-bold text-[10px] uppercase px-3.5 py-1 rounded-full absolute top-4 left-4 tracking-wider shadow-sm z-10">
              {currentWord.category.toUpperCase()}
            </span>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePlayWord}
              className="absolute top-4 right-4 p-3 bg-white text-orange-600 hover:bg-orange-600 hover:text-white rounded-2xl border border-orange-100 shadow-md cursor-pointer transition-all"
              title={texts.playPronunciation}
            >
              <Volume2 className="w-5 h-5 flex-shrink-0" />
            </motion.button>

            <div className="mt-8 mb-4">
              <h3 className="text-5xl md:text-6xl font-black text-white font-sans tracking-tight drop-shadow-md">
                {currentWord.spanish}
              </h3>
              <p className="text-sm font-bold text-orange-700 mt-3 font-mono bg-white/60 px-4 py-1.5 rounded-full inline-block">
                {currentWord.phonetics}
              </p>
            </div>

            <div className="border-t border-white/20 w-full pt-4 mt-4">
              <span className="text-xs uppercase font-extrabold text-white/60 tracking-wider block">
                {language === 'ru' ? 'Перевод' : 'Թարգմանություն'}
              </span>
              <p className="text-xl font-black text-white mt-1 drop-shadow-sm">
                {currentWord.translation[language]}
              </p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT BOARD COLUMN: Microphone status and Evaluation states */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div
                key="state-idle"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center h-full min-h-[220px] shadow-lg"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startListening}
                  className="w-20 h-20 bg-gradient-to-tr from-orange-500 to-red-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20 cursor-pointer mb-4"
                  id="start-speak-btn"
                >
                  <Mic className="w-8 h-8 stroke-[2.5]" />
                </motion.button>
                <p className="text-sm font-black text-white">
                  {texts.speakBtn}
                </p>
                <p className="text-[11px] text-white/80 mt-2 font-medium max-w-xs">
                  {language === 'ru' ? 'Слушайте образец, зажмите кнопку и произносите слово четко.' : 'Լսեք նմուշը, սեղմեք կոճակը և արտասանեք բառը հստակ։'}
                </p>
              </motion.div>
            )}

            {status === 'listening' && (
              <motion.div
                key="state-listening"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-orange-500/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center h-full min-h-[220px] shadow-lg"
              >
                {/* Animated waves container */}
                <div className="flex items-center gap-1.5 justify-center mb-6 h-10">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [12, 36, 12] }}
                      transition={{
                        duration: 0.75,
                        repeat: Infinity,
                        delay: i * 0.12,
                        ease: 'easeInOut'
                      }}
                      className="w-1.5 bg-orange-400 rounded-full"
                    />
                  ))}
                </div>
                <p className="text-base font-black text-white tracking-wide animate-pulse drop-shadow-sm">
                  {texts.listeningActive}
                </p>
                <p className="text-xs text-white/85 mt-2 max-w-xs leading-relaxed font-semibold">
                  {language === 'ru' ? 'Говорите испанское слово прямо сейчас!' : 'Արտասանեք իսպաներեն բառը հենց հիմա՛'}
                </p>
              </motion.div>
            )}

            {status === 'success' && (
              <motion.div
                key="state-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center h-full min-h-[220px] shadow-lg text-white"
                id="speak-check-success"
              >
                <div className="w-16 h-16 bg-white/20 text-white rounded-full flex items-center justify-center mb-4 shadow-inner">
                  <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                </div>
                <h4 className="text-lg font-black text-white">
                  {texts.correctPronunciation}
                </h4>
                <div className="flex items-center gap-1 bg-white/25 text-white text-[11px] font-extrabold px-3 py-1 rounded-full mt-3 uppercase tracking-wider shadow-sm border border-white/20">
                  <Sparkles className="w-3.5 h-3.5 fill-white/20" /> {texts.perfect} (+10)
                </div>

                <div className="flex gap-2.5 mt-6 w-full">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNextWord}
                    id="speak-next-btn-success"
                    className="flex-grow py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer border border-white/10"
                  >
                    {texts.nextBtn}
                  </motion.button>
                </div>
              </motion.div>
            )}

            {status === 'failed' && (
              <motion.div
                key="state-failed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-rose-500/25 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center h-full min-h-[220px] shadow-lg text-white"
                id="speak-check-failed"
              >
                <div className="w-16 h-16 bg-white/20 text-white rounded-full flex items-center justify-center mb-3">
                  <MicOff className="w-8 h-8" />
                </div>
                <h4 className="text-sm font-bold text-white leading-snug">
                  {texts.wrongPronunciation}
                </h4>
                <p className="text-base font-black text-white italic mt-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
                  "{transcript || '...'}"
                </p>

                <p className="text-[11px] text-white/80 mt-2">
                  <span className="font-bold">{texts.expected}</span> "{currentWord.spanish}"
                </p>

                <div className="flex gap-2 mt-5 w-full">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={startListening}
                    className="flex-grow py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-lg shadow-sm cursor-pointer flex items-center justify-center gap-1 border border-white/10"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{texts.tryAgain}</span>
                  </motion.button>
                  <button
                    onClick={handleNextWord}
                    className="px-4 py-2.5 bg-white/20 hover:bg-white/30 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer border border-white/10"
                  >
                    {texts.nextBtn}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Fallback Section (Always available) */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-lg">
            <div className="flex items-center gap-1 px-1.5 py-1 text-white/80 font-extrabold text-[10px] tracking-wider uppercase mb-2">
              <HelpCircle className="w-3.5 h-3.5 text-orange-400" />
              <span>{language === 'ru' ? 'Ручная проверка / Без микрофона' : 'Ձեռքով ստուգում / Առանց միկրոֆոնի'}</span>
            </div>
            
            <p className="text-[10px] text-white/70 mb-3 px-1.5 leading-relaxed font-semibold">
              {language === 'ru' 
                ? 'Если микрофон недоступен, прослушайте произношение и напишите испанское слово без ошибок для зачета!' 
                : 'Եթե միկրոֆոնը չի աշխատում, լսեք արտասանությունը և մուտքագրեք իսպաներեն բառը ճիշտ տառերով։'}
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                id="speak-fallback-input"
                placeholder={currentWord.spanish[0] + '...'}
                value={manualInputValue}
                onChange={(e) => setManualInputValue(e.target.value)}
                className="flex-grow px-3 py-2 text-xs border border-white/25 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 font-mono text-slate-800 bg-white"
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={checkManualMatch}
                id="speak-fallback-check-btn"
                className="px-4 py-2 bg-orange-600 text-white hover:bg-orange-700 font-extrabold text-xs rounded-lg shadow-sm cursor-pointer border border-white/10"
              >
                {texts.checkBtn}
              </motion.button>
            </div>
            {errorMsg && (
              <p className="text-[10px] text-orange-300 font-bold mt-2.5 bg-white/10 px-2 py-1.5 rounded-lg leading-relaxed text-center border border-white/10">
                ⚠️ {errorMsg}
              </p>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
