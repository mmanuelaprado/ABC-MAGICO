
import React, { useState, useCallback, useEffect } from 'react';
import { Menu } from './components/Menu.tsx';
import { LearnMode } from './components/LearnMode.tsx';
import { QuizMode } from './components/QuizMode.tsx';
import { SpellingMode } from './components/SpellingMode.tsx';
import { SyllableMode } from './components/SyllableMode.tsx';
import { SplashScreen } from './components/SplashScreen.tsx';
import { audioManager } from './utils/audio.ts';

enum GameMode {
  SPLASH = 'SPLASH',
  MENU = 'MENU',
  LEARN = 'LEARN',
  QUIZ = 'QUIZ',
  SPELLING = 'SPELLING',
  SYLLABLES = 'SYLLABLES'
}

const App: React.FC = () => {
  const [mode, setMode] = useState<GameMode>(GameMode.SPLASH);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  useEffect(() => {
    const handleFirstInteraction = () => {
      window.removeEventListener('click', handleFirstInteraction);
    };
    window.addEventListener('click', handleFirstInteraction);
    return () => window.removeEventListener('click', handleFirstInteraction);
  }, []);

  const navigateTo = useCallback((newMode: GameMode) => {
    audioManager.playClick();
    setMode(newMode);
  }, []);

  const startLevel = useCallback(() => {
    audioManager.playSuccess();
    audioManager.startBackgroundMusic();
    setMode(GameMode.MENU);
  }, []);

  const toggleMusic = () => {
    const newState = audioManager.toggleMusic();
    setMusicEnabled(newState);
    audioManager.playClick();
  };

  const toggleVoice = () => {
    const newState = audioManager.toggleVoice();
    setVoiceEnabled(newState);
    audioManager.playClick();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-2 md:p-4 overflow-hidden relative bg-blue-50">
      {/* Background Decor */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-200 rounded-full blur-3xl opacity-50 -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-pink-200 rounded-full blur-3xl opacity-50 -z-10 animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-30 -z-10"></div>

      {/* Control Buttons Overlay */}
      {mode !== GameMode.SPLASH && (
        <div className="absolute top-4 right-4 z-50 flex gap-2">
          <button 
            onClick={toggleVoice}
            className={`backdrop-blur-sm shadow-lg p-2 md:p-3 rounded-full hover:scale-110 transition-transform active:scale-95 flex items-center justify-center border-2 border-white ${voiceEnabled ? 'bg-white/80' : 'bg-gray-200/80'}`}
            title={voiceEnabled ? "Mudar Narração" : "Ligar Narração"}
          >
            {voiceEnabled ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            )}
          </button>
          <button 
            onClick={toggleMusic}
            className="bg-white/80 backdrop-blur-sm shadow-lg p-2 md:p-3 rounded-full hover:scale-110 transition-transform active:scale-95 flex items-center justify-center border-2 border-white"
            title={musicEnabled ? "Pausar Música" : "Tocar Música"}
          >
            {musicEnabled ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            )}
          </button>
        </div>
      )}

      <main className={`w-full max-w-5xl ${mode === GameMode.SPLASH ? 'h-screen' : 'min-h-[90vh] md:min-h-0 md:h-[85vh]'} bg-white/80 backdrop-blur-md rounded-3xl md:rounded-[3rem] shadow-2xl border-4 md:border-8 border-white flex flex-col items-center justify-center relative p-4 md:p-10 overflow-hidden transition-all duration-700`}>
        {mode !== GameMode.MENU && mode !== GameMode.SPLASH && (
          <button 
            onClick={() => navigateTo(GameMode.MENU)}
            className="absolute top-4 left-4 bg-white/90 shadow-lg p-2 md:p-3 rounded-full hover:scale-110 transition-transform active:scale-95 group z-50 border-2 border-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8 text-blue-500 group-hover:text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        )}

        <div className="w-full h-full flex flex-col items-center justify-center">
          {mode === GameMode.SPLASH && <SplashScreen onStart={startLevel} />}
          
          {mode === GameMode.MENU && (
            <Menu 
              onSelectLearn={() => navigateTo(GameMode.LEARN)}
              onSelectQuiz={() => navigateTo(GameMode.QUIZ)}
              onSelectSpelling={() => navigateTo(GameMode.SPELLING)}
              onSelectSyllables={() => navigateTo(GameMode.SYLLABLES)}
            />
          )}

          {mode === GameMode.LEARN && <LearnMode />}
          {mode === GameMode.QUIZ && <QuizMode />}
          {mode === GameMode.SPELLING && <SpellingMode />}
          {mode === GameMode.SYLLABLES && <SyllableMode />}
        </div>
      </main>
      
      {mode !== GameMode.SPLASH && (
        <p className="mt-4 text-gray-400 font-semibold tracking-wide flex items-center gap-2 text-sm md:text-base">
          <span className="text-xl">✨</span> ABC MÁGICO - V1.3
        </p>
      )}
    </div>
  );
};

export default App;
