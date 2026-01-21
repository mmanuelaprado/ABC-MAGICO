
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
  
  const slotRefs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const containerRef = useRef<HTMLDivElement>(null);

  const speak = (text: string, rate: number = 0.8) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = rate;
      window.speechSynthesis.speak(utterance);
    }
  };

  const initGame = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * SYLLABLE_WORDS.length);
    const word = SYLLABLE_WORDS[randomIndex];
    setCurrent(word);
    setJoined(false);
    setIsDragging(null);
    
    // Inicializa as sílabas em posições aleatórias na parte de baixo
    setSyllables([
      { id: 1, text: word.s1, isPlaced: false, currentPos: { x: 0, y: 0 }, startPos: { x: 0, y: 0 } },
      { id: 2, text: word.s2, isPlaced: false, currentPos: { x: 0, y: 0 }, startPos: { x: 0, y: 0 } }
    ]);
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
          speak(current.s1, 0.6);
          setTimeout(() => speak(current.s2, 0.6), 800);
          setTimeout(() => speak(current.full, 0.7), 1800);
        }
      }, 300);
    }
  };

  const onPointerDown = (id: number) => (e: React.PointerEvent) => {
    if (joined || syllables.find(s => s.id === id)?.isPlaced) return;
    
    setIsDragging(id);
    audioManager.playClick();
    const syllable = syllables.find(s => s.id === id);
    if (syllable) speak(syllable.text, 0.9);
    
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
      
      // Verifica colisão entre a sílaba arrastada e o seu quadrado de destino
      const isOver = !(
        syllableRect.right < slotRect.left ||
        syllableRect.left > slotRect.right ||
        syllableRect.bottom < slotRect.top ||
        syllableRect.top > slotRect.bottom
      );

      if (isOver) {
        // Encaixou!
        audioManager.playClick();
        const newSyllables = syllables.map(s => 
          s.id === id ? { ...s, isPlaced: true, currentPos: { x: 0, y: 0 } } : s
        );
        setSyllables(newSyllables);
        checkCompletion(newSyllables);
      } else {
        // Errou, volta para o início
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
      className="w-full h-full flex flex-col items-center justify-between py-6 animate-in zoom-in duration-500 relative select-none touch-none overflow-hidden"
      onPointerMove={onPointerMove}
    >
      {/* Título e Instrução */}
      <div className="text-center z-10 px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600 mb-2">
          {joined ? "Parabéns!" : "Leve a sílaba ao lugar certo"}
        </h2>
      </div>

      {/* Área Central: Slots de Encaixe */}
      <div className="flex-1 w-full flex flex-col items-center justify-center gap-10">
        {!joined ? (
          <div className="flex gap-6 md:gap-10">
            {/* Slot 1 */}
            <div 
              ref={slotRefs[0]}
              className={`w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-[2rem] border-4 border-dashed flex items-center justify-center transition-all duration-300
                ${syllables[0]?.isPlaced ? 'bg-rose-400 border-transparent shadow-xl' : 'bg-white/50 border-gray-300'}
              `}
            >
              {syllables[0]?.isPlaced && (
                <span className="text-5xl sm:text-6xl md:text-8xl font-bold text-white animate-in zoom-in">{current.s1}</span>
              )}
            </div>

            {/* Slot 2 */}
            <div 
              ref={slotRefs[1]}
              className={`w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-[2rem] border-4 border-dashed flex items-center justify-center transition-all duration-300
                ${syllables[1]?.isPlaced ? 'bg-orange-400 border-transparent shadow-xl' : 'bg-white/50 border-gray-300'}
              `}
            >
              {syllables[1]?.isPlaced && (
                <span className="text-5xl sm:text-6xl md:text-8xl font-bold text-white animate-in zoom-in">{current.s2}</span>
              )}
            </div>
          </div>
        ) : (
          /* Visualização da Palavra Completa */
          <div className="flex flex-col items-center animate-in zoom-in duration-500">
             <div className="text-[12rem] md:text-[16rem] mb-4 animate-bounce">
              {current.icon}
            </div>
            <div className={`p-8 md:p-12 ${current.color} text-white rounded-[4rem] shadow-2xl border-8 md:border-[16px] border-white correct-pop flex gap-2`}>
              <span className="text-7xl sm:text-9xl md:text-[12rem] font-black tracking-tighter">{current.full}</span>
            </div>
          </div>
        )}
      </div>

      {/* Área Inferior: Sílabas para Arrastar */}
      {!joined && (
        <div className="h-40 md:h-52 w-full flex items-center justify-center gap-10 md:gap-20 bg-blue-100/30 rounded-[3rem] p-4">
          {syllables.map((s) => (
            !s.isPlaced && (
              <div
                key={s.id}
                onPointerDown={onPointerDown(s.id)}
                onPointerUp={onPointerUp(s.id)}
                style={{
                  transform: `translate(${s.currentPos.x}px, ${s.currentPos.y}px) ${isDragging === s.id ? 'scale(1.15) rotate(5deg)' : 'scale(1)'}`,
                  zIndex: isDragging === s.id ? 50 : 10,
                  transition: isDragging === s.id ? 'none' : 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
                className={`
                  w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 flex items-center justify-center rounded-3xl shadow-xl text-4xl sm:text-5xl md:text-7xl font-bold border-4 border-white cursor-grab active:cursor-grabbing
                  ${s.id === 1 ? 'bg-rose-400 text-white' : 'bg-orange-400 text-white'}
                `}
              >
                {s.text}
              </div>
            )
          ))}
        </div>
      )}

      {/* Botões de Controle */}
      <div className="w-full flex justify-center gap-4 mt-4 px-4 h-16">
        {joined && (
          <button
            onClick={initGame}
            className="px-10 py-4 bg-green-500 text-white rounded-3xl font-black text-2xl shadow-xl hover:scale-105 active:scale-95 transition-all border-4 border-white flex items-center gap-2"
          >
            NOVO <span className="text-3xl">➡️</span>
          </button>
        )}
        {!joined && (
           <button
            onClick={() => speak(`${current.s1} ${current.s2}`, 0.6)}
            className="px-6 py-2 bg-white text-blue-500 rounded-2xl font-bold shadow-md border-2 border-blue-100 flex items-center gap-2"
          >
            <span className="text-2xl">🔊</span> OUVIR
          </button>
        )}
      </div>

      {/* Personagem Mascotinho */}
      <div className="absolute bottom-4 left-4 text-7xl md:text-9xl opacity-40 select-none z-0">
        ⭐✨
      </div>
    </div>
  );
};
