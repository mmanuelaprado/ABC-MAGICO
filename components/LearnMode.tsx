
import React, { useState } from 'react';
import { ALPHABET_DATA, AlphabetItem } from '../constants';
import { audioManager } from '../utils/audio';

export const LearnMode: React.FC = () => {
  const [selected, setSelected] = useState<AlphabetItem | null>(null);

  const handleSelect = (item: AlphabetItem) => {
    audioManager.playClick();
    setSelected(item);
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row items-stretch gap-6 md:gap-10 animate-in fade-in duration-500 overflow-hidden">
      {/* Container das Letras - Ocupa o espaço restante e permite scroll se necessário */}
      <div className="flex-1 min-h-0 order-2 md:order-1">
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3 overflow-y-auto h-full pr-2 pb-4 scrollbar-hide content-start">
          {ALPHABET_DATA.map((item) => (
            <button
              key={item.letter}
              onClick={() => handleSelect(item)}
              className={`
                aspect-square flex items-center justify-center rounded-2xl text-2xl md:text-3xl font-bold transition-all
                ${selected?.letter === item.letter 
                  ? `${item.color} text-white scale-105 shadow-lg ring-4 ring-white/50` 
                  : 'bg-white text-gray-400 hover:bg-gray-100 shadow-sm border-2 border-transparent hover:border-blue-100'}
              `}
            >
              {item.letter}
            </button>
          ))}
        </div>
      </div>

      {/* Card de Detalhes - Fixo ao lado no desktop, topo ou base no mobile */}
      <div className="w-full md:w-72 lg:w-80 flex-shrink-0 flex items-center justify-center order-1 md:order-2">
        {selected ? (
          <div className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-xl border-4 border-blue-50 w-full flex flex-col items-center justify-center gap-4 md:gap-6 animate-in zoom-in slide-in-from-top-4 md:slide-in-from-right-4 duration-300">
            <div className={`w-24 h-24 md:w-40 md:h-40 rounded-full ${selected.color} flex items-center justify-center text-5xl md:text-7xl text-white font-bold shadow-inner bubble-float`}>
              {selected.letter}
            </div>
            
            <div className="text-7xl md:text-8xl hover:scale-110 transition-transform cursor-default select-none">
              {selected.icon}
            </div>
            
            <div className="text-center">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-0.5">Dizemos...</p>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-wider">
                {selected.word}
              </h3>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-300 py-4 md:py-0">
            <div className="text-6xl md:text-8xl mb-2 animate-bounce">☝️</div>
            <p className="text-lg md:text-xl font-bold leading-tight">Toque em uma letra<br/><span className="text-sm md:text-lg font-medium">para começar!</span></p>
          </div>
        )}
      </div>
    </div>
  );
};
