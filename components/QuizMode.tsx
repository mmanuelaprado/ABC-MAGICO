
import React, { useState, useEffect, useCallback } from 'react';
import { ALPHABET_DATA, AlphabetItem } from '../constants';
import { audioManager } from '../utils/audio';

export const QuizMode: React.FC = () => {
  const [current, setCurrent] = useState<AlphabetItem | null>(null);
  const [options, setOptions] = useState<AlphabetItem[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);

  const nextQuestion = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * ALPHABET_DATA.length);
    const correctItem = ALPHABET_DATA[randomIndex];
    
    // Pick 3 more unique random items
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
  }, []);

  useEffect(() => {
    nextQuestion();
  }, [nextQuestion]);

  const handleChoice = (choice: AlphabetItem) => {
    if (choice.letter === current?.letter) {
      audioManager.playSuccess();
      setFeedback('correct');
      setScore(s => s + 1);
      setTimeout(() => {
        nextQuestion();
      }, 1500);
    } else {
      audioManager.playError();
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 800);
    }
  };

  if (!current) return null;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8 animate-in zoom-in duration-500">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-3xl">⭐</span>
        <span className="text-2xl font-bold text-orange-500">{score} pontos</span>
      </div>

      <div className="relative">
        <div className="bg-white p-8 rounded-[3rem] shadow-xl border-8 border-yellow-100 flex flex-col items-center min-w-[300px]">
          <p className="text-2xl font-bold text-blue-500 mb-6">Com qual letra começa?</p>
          <div className="text-9xl mb-6 animate-pulse select-none">
            {current.icon}
          </div>
          <h2 className="text-4xl font-bold text-gray-700 tracking-wider invisible">{current.word}</h2>
        </div>

        {feedback === 'correct' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-green-400/90 rounded-[3rem] text-white animate-in zoom-in duration-300 z-10">
            <span className="text-8xl mb-2">🥳</span>
            <span className="text-4xl font-bold">PARABÉNS!</span>
            <span className="text-xl font-medium mt-2">A letra é {current.letter}</span>
          </div>
        )}
        
        {feedback === 'wrong' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-400/90 rounded-[3rem] text-white animate-bounce z-10">
            <span className="text-8xl mb-2">😅</span>
            <span className="text-3xl font-bold">Tente de novo!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-lg">
        {options.map((opt) => (
          <button
            key={opt.letter}
            disabled={feedback === 'correct'}
            onClick={() => handleChoice(opt)}
            className={`
              h-20 md:h-24 flex items-center justify-center rounded-[1.5rem] text-4xl font-bold shadow-lg transition-all active:scale-90
              ${opt.color} text-white hover:scale-110
            `}
          >
            {opt.letter}
          </button>
        ))}
      </div>
    </div>
  );
};
