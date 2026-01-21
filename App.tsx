
import React, { useState, useCallback, useEffect } from 'react';
import { Menu } from './components/Menu';
import { LearnMode } from './components/LearnMode';
import { QuizMode } from './components/QuizMode';
import { SpellingMode } from './components/SpellingMode';
import { audioManager } from './utils/audio';

enum GameMode {
  MENU = 'MENU',
  LEARN = 'LEARN',
  QUIZ = 'QUIZ',
  SPELLING = 'SPELLING'
}

const App: React.FC = () => {
  const [mode, setMode] = useState<GameMode>(GameMode.MENU);
  const [musicEnabled, setMusicEnabled] = useState(true);

  // Inicia a música na primeira interação (clique) para contornar restrições do navegador
  useEffect(() => {
    const handleFirstInteraction = () => {
      audioManager.startBackgroundMusic();
      window.removeEventListener('click', handleFirstInteraction);
    };
    window.addEventListener('click', handleFirstInteraction);
    return () => window.removeEventListener('click', handleFirstInteraction);
  }, []);

  const navigateTo = useCallback((newMode: GameMode) => {
    audioManager.playClick();
    setMode(newMode);
  }, []);

  const toggleMusic = () => {
    const newState = audioManager.toggleMusic();
    setMusicEnabled(newState);
    audioManager.playClick();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Background Decorations */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-200 rounded-full blur-3xl opacity-50 -z-10"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-pink-200 rounded-full blur-3xl opacity-50 -z-10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-30 -z-10"></div>

      {/* Music Toggle Control */}
      <button 
        onClick={toggleMusic}
        className="absolute top-6 right-6 bg-white shadow-lg p-3 rounded-full hover:scale-110 transition-transform active:scale-95 group z-50 flex items-center justify-center"
        title={musicEnabled ? "Pausar Música" : "Tocar Música"}
      >
        {musicEnabled ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
        )}
      </button>

      <main className="w-full max-w-4xl h-[85vh] bg-white/70 backdrop-blur-md rounded-[3rem] shadow-2xl border-8 border-white flex flex-col items-center justify-center relative p-6 md:p-10">
        {mode !== GameMode.MENU && (
          <button 
            onClick={() => navigateTo(GameMode.MENU)}
            className="absolute top-6 left-6 bg-white shadow-lg p-3 rounded-full hover:scale-110 transition-transform active:scale-95 group z-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500 group-hover:text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        )}

        {mode === GameMode.MENU && (
          <Menu 
            onSelectLearn={() => navigateTo(GameMode.LEARN)}
            onSelectQuiz={() => navigateTo(GameMode.QUIZ)}
            onSelectSpelling={() => navigateTo(GameMode.SPELLING)}
          />
        )}

        {mode === GameMode.LEARN && <LearnMode />}
        {mode === GameMode.QUIZ && <QuizMode />}
        {mode === GameMode.SPELLING && <SpellingMode />}
      </main>
      
      <p className="mt-4 text-gray-400 font-semibold tracking-wide flex items-center gap-2">
        <span className="text-xl">✨</span> ABC MÁGICO - V1.0
      </p>
    </div>
  );
};

export default App;
