
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ALPHABET_DATA, AlphabetItem, SPELLING_WORDS } from '../constants.tsx';
import { audioManager } from '../utils/audio.ts';

export const SpellingMode: React.FC = () => {
  const [current, setCurrent] = useState<AlphabetItem | null>(null);
  const [maskedWord, setMaskedWord] = useState<string[]>([]);
  const [missingIndex, setMissingIndex] = useState(-1);
  const [choices, setChoices] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'won'>('idle');
  const lastWordRef = useRef<string | null>(null);

  const nextWord = useCallback(() => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * SPELLING_WORDS.length);
    } while (SPELLING_WORDS[randomIndex].word === lastWordRef.current && SPELLING_WORDS.length > 1);

    const item = SPELLING_WORDS[randomIndex];
    lastWordRef.current = item.word;
    
    const wordArr = item.word.split('');
    const mIndex = Math.floor(Math.random() * wordArr.length);
    const correctLetter = wordArr[mIndex];
    
    const otherLetters: string[] = [];
    while (otherLetters.length < 3) {
      const l = ALPHABET_DATA[Math.floor(Math.random() * ALPHABET_DATA.length)].letter;
      if (l !== correctLetter && !otherLetters.includes(l)) {
        otherLetters.push(l);
      }
    }

    const shuffled = [correctLetter, ...otherLetters].sort(() => Math.random() - 0.5);

    setCurrent(item);
    setMaskedWord(wordArr);
    setMissingIndex(mIndex);
    setChoices(shuffled);
    setStatus('idle');
  }, []);

  useEffect(() => {
    nextWord();
  }, [nextWord]);

  const handleChoice = (letter: string) => {
    if (!current) return;
    if (letter === current.word[missingIndex]) {
      audioManager.playFanfare();
      setStatus('won');
      setTimeout(() => {
        nextWord();
      }, 2000);
    } else {
      audioManager.playError();
    }
  };

  if (!current) return null;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-10 animate-in slide-in-from-bottom duration-500">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-purple-600 mb-2">Complete a Palavra</h2>
        <p className="text-gray-400 font-medium">Qual letra está faltando?</p>
      </div>

      <div className="flex flex-col items-center bg-white p-10 rounded-[4rem] shadow-2xl border-4 border-purple-50">
        <div className="text-8xl mb-8 hover:scale-110 transition-transform select-none">
          {current.icon}
        </div>
        
        <div className="flex gap-2 md:gap-4 flex-wrap justify-center">
          {maskedWord.map((char, idx) => (
            <div 
              key={idx}
              className={`
                w-12 h-16 md:w-16 md:h-20 flex items-center justify-center rounded-2xl text-3xl md:text-5xl font-bold shadow-sm transition-all
                ${idx === missingIndex && status !== 'won' ? 'border-4 border-dashed border-purple-300 bg-purple-50 text-transparent' : 'bg-gray-50 text-gray-700 border-2 border-gray-100'}
                ${idx === missingIndex && status === 'won' ? 'bg-green-400 text-white border-green-500 scale-110 correct-pop' : ''}
              `}
            >
              {status === 'won' || idx !== missingIndex ? char : '?'}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 w-full max-lg">
        {choices.map((letter) => (
          <button
            key={letter}
            disabled={status === 'won'}
            onClick={() => handleChoice(letter)}
            className={`
              h-16 md:h-20 rounded-[1.2rem] text-3xl font-bold shadow-md transition-all active:scale-95
              bg-white text-purple-500 border-4 border-purple-100 hover:bg-purple-500 hover:text-white hover:border-purple-400
              ${status === 'won' ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {letter}
          </button>
        ))}
      </div>

      {status === 'won' && (
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none z-50">
          <div className="text-9xl animate-bounce">🎈✨</div>
        </div>
      )}
    </div>
  );
};
