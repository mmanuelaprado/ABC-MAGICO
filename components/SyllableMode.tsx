
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SYLLABLE_WORDS, SyllableWord } from '../constants.tsx';
import { audioManager } from '../utils/audio.ts';

interface DraggableSyllable {
  id: number;
  text: string;
  isPlaced: boolean;
  currentPos: { x: number; y: number };
  startPos: { x: number; y: number };
}

export const SyllableMode: React.FC = () => {
  const [current, setCurrent] = useState<SyllableWord | null>(null);
  const [syllables, setSyllables] = useState<DraggableSyllable[]>([]);
  const [isDragging, setIsDragging] = useState<number | null>(null);
  const [joined, setJoined] = useState(false);
  const lastWordRef = useRef<string | null>(null);
  
  const slotRefs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const containerRef = useRef<HTMLDivElement>(null);

  const initGame = useCallback(() => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * SYLLABLE_WORDS.length);
    } while (SYLLABLE_WORDS[randomIndex].full === lastWordRef.current && SYLLABLE_WORDS.length > 1);

    const word = SYLLABLE_WORDS[randomIndex];
    lastWordRef.current = word.full;
    
    setCurrent(word);
    setJoined(false);
    setIsDragging(null);
    
    setSyllables([
      { id: 1, text: word.s1, isPlaced: false, currentPos: { x: 0, y: 0 }, startPos: { x: 0, y: 0 } },
      { id: 2, text: word.s2, isPlaced: false, currentPos: { x: 0, y: 0 }, startPos: { x: 0, y: 0 } }
    ]);

    // Narração inicial curta para incentivar a criança
    setTimeout(() => {
      audioManager.speak(`Leve as sílabas para formar ${word.full.toLowerCase()}`, 1.0);
    }, 500);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const checkCompletion = (updatedSyllables: DraggableSyllable[]) => {
    if (updatedSyllables.every(s => s.isPlaced)) {
      setTimeout(() => {
        setJoined(true);
        audioManager.playSuccess();
        if (current) {
          // Fala as sílabas pausadamente e depois a palavra cheia
          audioManager.speak(`${current.s1}, ${current.s2}. ${current.full}!`, 0.85);
        }
      }, 300);
    }
  };

  const onPointerDown = (id: number) => (e: React.PointerEvent) => {
    if (joined || syllables.find(s => s.id === id)?.isPlaced) return;
    
    const syllable = syllables.find(s => s.id === id);
    if (syllable) audioManager.speak(syllable.text, 1.1);
    
    setIsDragging(id);
    audioManager.playClick();
    
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (isDragging === null || joined) return;

    setSyllables(prev => prev.map(s => {
      if (s.id === isDragging) {
        return { ...s, currentPos: { x: s.currentPos.x + e.movementX, y: s.currentPos.y + e.movementY } };
      }
      return s;
    }));
  };

  const onPointerUp = (id: number) => (e: React.PointerEvent) => {
    if (isDragging !== id || joined) return;
    setIsDragging(null);

    const syllableElement = e.target as HTMLElement;
    const syllableRect = syllableElement.getBoundingClientRect();
    const targetSlot = slotRefs[id - 1].current;

    if (targetSlot) {
      const slotRect = targetSlot.getBoundingClientRect();
      
      const isOver = !(
        syllableRect.right < slotRect.left ||
        syllableRect.left > slotRect.right ||
        syllableRect.bottom < slotRect.top ||
        syllableRect.top > slotRect.bottom
      );

      if (isOver) {
        audioManager.playClick();
        const newSyllables = syllables.map(s => 
          s.id === id ? { ...s, isPlaced: true, currentPos: { x: 0, y: 0 } } : s
        );
        setSyllables(newSyllables);
        checkCompletion(newSyllables);
      } else {
        setSyllables(prev => prev.map(s => 
          s.id === id ? { ...s, currentPos: { x: 0, y: 0 } } : s
        ));
      }
    }
  };

  if (!current) return null;

  return (
    <div 
      ref={containerRef}
      className="w-full h-full flex flex-col items-center justify-between py-4 animate-in zoom-in duration-500 relative select-none touch-none overflow-hidden"
      onPointerMove={onPointerMove}
    >
      <div className="text-center z-10 px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600 mb-1">
          {joined ? "Parabéns!" : "Leve a sílaba ao lugar certo"}
        </h2>
      </div>

      <div className="flex-1 w-full flex flex-col items-center justify-center gap-6 md:gap-10">
        {!joined ? (
          <div className="flex gap-4 md:gap-10">
            <div 
              ref={slotRefs[0]}
              className={`w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-[2rem] border-4 border-dashed flex items-center justify-center transition-all duration-300
                ${syllables[0]?.isPlaced ? 'bg-rose-400 border-transparent shadow-xl' : 'bg-white/50 border-gray-300'}
              `}
            >
              {syllables[0]?.isPlaced && (
                <span className="text-4xl sm:text-6xl md:text-8xl font-bold text-white animate-in zoom-in">{current.s1}</span>
              )}
            </div>

            <div 
              ref={slotRefs[1]}
              className={`w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-[2rem] border-4 border-dashed flex items-center justify-center transition-all duration-300
                ${syllables[1]?.isPlaced ? 'bg-orange-400 border-transparent shadow-xl' : 'bg-white/50 border-gray-300'}
              `}
            >
              {syllables[1]?.isPlaced && (
                <span className="text-4xl sm:text-6xl md:text-8xl font-bold text-white animate-in zoom-in">{current.s2}</span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center animate-in zoom-in duration-500">
             <div className="text-[10rem] md:text-[14rem] mb-2 animate-bounce">
              {current.icon}
            </div>
            <div className={`p-6 md:p-10 ${current.color} text-white rounded-[3rem] md:rounded-[4rem] shadow-2xl border-4 md:border-[16px] border-white correct-pop flex gap-2`}>
              <span className="text-6xl sm:text-8xl md:text-[10rem] font-black tracking-tighter">{current.full}</span>
            </div>
          </div>
        )}
      </div>

      {!joined && (
        <div className="h-32 sm:h-40 md:h-52 w-full flex items-center justify-center gap-6 md:gap-20 bg-blue-100/30 rounded-[2rem] md:rounded-[3rem] p-4 mb-2">
          {syllables.map((s) => (
            !s.isPlaced && (
              <div
                key={s.id}
                onPointerDown={onPointerDown(s.id)}
                onPointerUp={onPointerUp(s.id)}
                style={{
                  transform: `translate(${s.currentPos.x}px, ${s.currentPos.y}px)`,
                  zIndex: isDragging === s.id ? 50 : 10,
                  transition: isDragging === s.id ? 'none' : 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
                className={`
                  w-20 h-20 sm:w-32 sm:h-32 md:w-40 md:h-40 flex items-center justify-center rounded-2xl md:rounded-3xl shadow-xl text-3xl sm:text-5xl md:text-7xl font-bold border-4 border-white cursor-grab active:cursor-grabbing transition-transform
                  ${s.id === 1 ? 'bg-rose-400 text-white' : 'bg-orange-400 text-white'}
                  ${isDragging === s.id ? 'scale-110' : 'scale-1'}
                `}
              >
                <div className={isDragging === s.id ? 'animate-wiggle-pulse' : ''}>
                  {s.text}
                </div>
              </div>
            )
          ))}
        </div>
      )}

      <div className="w-full flex justify-center gap-4 px-4 h-14 md:h-16 relative z-20">
        <button
          onClick={() => audioManager.speak(joined ? current.full : "O que será que formamos?")}
          className="px-6 py-2 bg-white text-blue-500 rounded-xl md:rounded-2xl font-bold shadow-md border-2 border-blue-100 flex items-center gap-2 hover:bg-blue-50 transition-colors"
        >
          <span className="text-xl md:text-2xl">🔊</span> OUVIR
        </button>
        {joined && (
          <button
            onClick={initGame}
            className="px-8 md:px-10 py-3 md:py-4 bg-green-500 text-white rounded-2xl md:rounded-3xl font-black text-xl md:text-2xl shadow-xl hover:scale-105 active:scale-95 transition-all border-4 border-white flex items-center gap-2"
          >
            PRÓXIMO <span className="text-2xl md:text-3xl">➡️</span>
          </button>
        )}
      </div>

      <div className="absolute top-20 right-4 text-6xl md:text-8xl opacity-10 select-none pointer-events-none -z-10 animate-pulse">
        ⭐
      </div>
      <div className="absolute bottom-10 left-4 text-6xl md:text-8xl opacity-10 select-none pointer-events-none -z-10 animate-pulse delay-700">
        ✨
      </div>
    </div>
  );
};
