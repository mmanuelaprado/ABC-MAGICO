
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ALPHABET_DATA, AlphabetItem } from '../constants.tsx';
import { audioManager } from '../utils/audio.ts';

export const QuizMode: React.FC = () => {
  const [current, setCurrent] = useState<AlphabetItem | null>(null);
  const [options, setOptions] = useState<AlphabetItem[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const lastIdRef = useRef<string | null>(null);

  const nextQuestion = useCallback(() => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * ALPHABET_DATA.length);
    } while (ALPHABET_DATA[randomIndex].letter === lastIdRef.current && ALPHABET_DATA.length > 1);

    const correctItem = ALPHABET_DATA[randomIndex];
    lastIdRef.current = correctItem.letter;
    
    const otherOptions: AlphabetItem[] = [];
    while (otherOptions.length < 3) {
      const opt = ALPHABET_DATA[Math.floor(Math.random() * ALPHABET_DATA.length)];
      if (opt.letter !== correctItem.letter && !otherOptions.find(o => o.letter === opt.letter)) {
        otherOptions.push(opt);
      }
    }

    const shuffled = [correctItem, ...otherOptions].sort(() => Math.random() - 0.5);
    
    setCurrent(correctItem);
    setOptions(shuffled);
    setFeedback(null);
    
    // Pergunta em voz
    setTimeout(() => {
      audioManager.speak("Com qual letra começa este desenho?", 1.0);
    }, 300);
  }, []);

  useEffect(() => {
    nextQuestion();
  }, [nextQuestion]);

  const handleChoice = (choice: AlphabetItem) => {
    if (choice.letter === current?.letter) {
      audioManager.playSuccess();
      setFeedback('correct');
      setScore(s => s + 1);
      audioManager.speak(`Muito bem! ${current.letter} de ${current.word.toLowerCase()}`, 1.0);
      setTimeout(() => {
        nextQuestion();
      }, 2000);
    } else {
      audioManager.playError();
      setFeedback('wrong');
      audioManager.speak("Poxa, tente de novo!", 1.0);
      setTimeout(() => setFeedback(null), 1200);
    }
  };

  if (!current) return null;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 md:gap-8 animate-in zoom-in duration-500 max-w-2xl mx-auto px-2">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-2xl md:text-3xl">⭐</span>
        <span className="text-xl md:text-2xl font-bold text-orange-500">{score} pontos</span>
      </div>

      <div className="relative w-full">
        <div className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[3rem] shadow-xl border-4 md:border-8 border-yellow-100 flex flex-col items-center w-full">
          <button 
            onClick={() => audioManager.speak("Com qual letra começa este desenho?")}
            className="text-xl md:text-2xl font-bold text-blue-500 mb-4 md:mb-6 text-center flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
          >
            Com qual letra começa? <span className="text-sm">🔊</span>
          </button>
          <div 
            onClick={() => audioManager.speak(current.word)}
            className="text-8xl md:text-9xl mb-2 animate-pulse select-none cursor-pointer"
          >
            {current.icon}
          </div>
        </div>

        {feedback === 'correct' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-green-400/95 rounded-3xl md:rounded-[3rem] text-white animate-in zoom-in duration-300 z-10 p-4 text-center">
            <span className="text-6xl md:text-8xl mb-2">🥳</span>
            <span className="text-3xl md:text-4xl font-bold">PARABÉNS!</span>
            <span className="text-lg md:text-xl font-medium mt-2">A letra é {current.letter}</span>
          </div>
        )}
        
        {feedback === 'wrong' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-400/95 rounded-3xl md:rounded-[3rem] text-white animate-bounce z-10 p-4 text-center">
            <span className="text-6xl md:text-8xl mb-2">😅</span>
            <span className="text-2xl md:text-3xl font-bold">Tente de novo!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4 w-full">
        {options.map((opt) => (
          <button
            key={opt.letter}
            disabled={feedback === 'correct'}
            onClick={() => handleChoice(opt)}
            className={`
              h-16 md:h-24 flex items-center justify-center rounded-2xl md:rounded-[1.5rem] text-3xl md:text-4xl font-bold shadow-lg transition-all active:scale-90
              ${opt.color} text-white hover:scale-105
            `}
          >
            {opt.letter}
          </button>
        ))}
      </div>
    </div>
  );
};
