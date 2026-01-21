
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SYLLABLE_WORDS, SyllableWord } from '../constants.tsx';
import { audioManager } from '../utils/audio.ts';

export const SyllableMode: React.FC = () => {
  const [current, setCurrent] = useState<SyllableWord | null>(null);
  const [joined, setJoined] = useState(false);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<number | null>(null); // 1 ou 2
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

  const nextWord = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * SYLLABLE_WORDS.length);
    setCurrent(SYLLABLE_WORDS[randomIndex]);
    setJoined(false);
    setDragPos({ x: 0, y: 0 });
    setIsDragging(null);
  }, []);

  useEffect(() => {
    nextWord();
  }, [nextWord]);

  const handleJoin = useCallback(() => {
    if (!current || joined) return;
    setJoined(true);
    setIsDragging(null);
    audioManager.playSuccess();
    
    // Pronúncia pedagógica
    speak(`${current.s1}`, 0.6);
    setTimeout(() => speak(`${current.s2}`, 0.6), 900);
    setTimeout(() => speak(`${current.full}`, 0.7), 2000);
  }, [current, joined]);

  const onPointerDown = (id: number) => (e: React.PointerEvent) => {
    if (joined) return;
    setIsDragging(id);
    const item = id === 1 ? current?.s1 : current?.s2;
    if (item) speak(item, 0.9);
    audioManager.playClick();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (isDragging === null || joined) return;
    
    const newX = dragPos.x + e.movementX;
    const newY = dragPos.y + e.movementY;
    
    setDragPos({ x: newX, y: newY });

    // Detecção de proximidade (encaixe magnético)
    // Se a distância for pequena entre os dois lados, junta
    const threshold = 120; 
    if (Math.abs(newX) > threshold || Math.abs(newY) > threshold) {
        // Lógica simples: se arrastar um em direção ao centro/outro
        // Aqui usamos uma distância relativa simples
    }
    
    // Simplificação para crianças: se ele "mexer" muito em direção ao outro lado
    const distance = Math.sqrt(newX * newX + newY * newY);
    if (distance > 150) {
        handleJoin();
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (joined) return;
    setIsDragging(null);
    setDragPos({ x: 0, y: 0 });
  };

  const listenAgain = () => {
    if (!current) return;
    audioManager.playClick();
    speak(`${current.s1}`, 0.6);
    setTimeout(() => speak(`${current.s2}`, 0.6), 900);
    setTimeout(() => speak(`${current.full}`, 0.7), 2000);
  };

  if (!current) return null;

  return (
    <div 
      ref={containerRef}
      className="w-full h-full flex flex-col items-center justify-between py-6 md:py-10 animate-in zoom-in duration-500 relative select-none touch-none"
      onPointerMove={onPointerMove}
    >
      {/* Título */}
      <div className="text-center z-10 px-4">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-blue-600 drop-shadow-md mb-2">
          Vamos juntar as sílabas!
        </h2>
        <p className="text-gray-500 font-medium text-lg md:text-xl">
          Arraste as sílabas para formar a palavra
        </p>
      </div>

      {/* Área Central de Jogo */}
      <div className="flex-1 w-full flex items-center justify-center relative overflow-visible">
        {!joined ? (
          <div className="flex items-center justify-between w-full max-w-2xl px-8 gap-8">
            {/* Sílaba 1 */}
            <div 
              onPointerDown={onPointerDown(1)}
              onPointerUp={onPointerUp}
              style={{ 
                transform: isDragging === 1 ? `translate(${dragPos.x}px, ${dragPos.y}px) scale(1.1)` : 'none',
                transition: isDragging === 1 ? 'none' : 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52 bg-rose-400 text-white rounded-[2rem] md:rounded-[3rem] shadow-2xl flex items-center justify-center text-5xl sm:text-6xl md:text-8xl font-bold border-8 border-white cursor-grab active:cursor-grabbing z-20"
            >
              {current.s1}
            </div>

            <div className="text-5xl md:text-7xl text-gray-200 font-black animate-pulse">+</div>

            {/* Sílaba 2 */}
            <div 
              onPointerDown={onPointerDown(2)}
              onPointerUp={onPointerUp}
              style={{ 
                transform: isDragging === 2 ? `translate(${dragPos.x}px, ${dragPos.y}px) scale(1.1)` : 'none',
                transition: isDragging === 2 ? 'none' : 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52 bg-orange-400 text-white rounded-[2rem] md:rounded-[3rem] shadow-2xl flex items-center justify-center text-5xl sm:text-6xl md:text-8xl font-bold border-8 border-white cursor-grab active:cursor-grabbing z-20"
            >
              {current.s2}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center animate-in zoom-in duration-500 scale-110">
            <div className="text-[10rem] md:text-[14rem] mb-4 drop-shadow-xl animate-bounce">
              {current.icon}
            </div>
            <div className={`flex gap-1 md:gap-3 p-4 md:p-8 ${current.color} text-white rounded-[3rem] shadow-2xl border-8 md:border-[12px] border-white correct-pop`}>
              <span className="text-6xl sm:text-8xl md:text-[10rem] font-black tracking-tighter">{current.s1}</span>
              <span className="text-6xl sm:text-8xl md:text-[10rem] font-black tracking-tighter">{current.s2}</span>
            </div>
          </div>
        )}
      </div>

      {/* Controles Inferiores */}
      <div className="w-full flex flex-col items-center gap-4 z-10">
        <div className="flex gap-4">
          <button
            onClick={listenAgain}
            className="flex items-center gap-3 px-8 py-4 bg-white text-blue-500 rounded-2xl font-black text-xl shadow-xl hover:scale-105 active:scale-95 transition-all border-4 border-blue-100"
          >
            <span className="text-3xl">📢</span> OUVIR DE NOVO
          </button>
          
          {joined && (
            <button
              onClick={nextWord}
              className="flex items-center gap-3 px-8 py-4 bg-green-500 text-white rounded-2xl font-black text-xl shadow-xl hover:scale-105 active:scale-95 transition-all border-4 border-white"
            >
              PRÓXIMO <span className="text-3xl">➡️</span>
            </button>
          )}
        </div>
      </div>

      {/* Personagem Sorridente */}
      <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 text-8xl md:text-[12rem] bubble-float pointer-events-none opacity-90 select-none z-0 rotate-[-5deg]">
        👶✨
      </div>
    </div>
  );
};
