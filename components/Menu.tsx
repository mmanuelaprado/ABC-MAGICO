
import React from 'react';
import { audioManager } from '../utils/audio.ts';

interface MenuProps {
  onSelectLearn: () => void;
  onSelectQuiz: () => void;
  onSelectSpelling: () => void;
  onSelectSyllables: () => void;
}

export const Menu: React.FC<MenuProps> = ({ onSelectLearn, onSelectQuiz, onSelectSpelling, onSelectSyllables }) => {
  return (
    <div className="text-center w-full max-w-4xl px-2 py-8 overflow-y-auto scrollbar-hide">
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-blue-600 mb-2 drop-shadow-sm mobile-shrink-title">
        ABC <span className="text-pink-500">Mágico</span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl text-gray-500 font-medium mb-8 md:mb-12">Onde aprender é uma aventura!</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
        <MenuButton 
          title="Aprender" 
          description="O Alfabeto" 
          color="bg-green-400"
          icon="🎨"
          onClick={onSelectLearn}
        />
        <MenuButton 
          title="Sílabas" 
          description="Junte as partes" 
          color="bg-rose-400"
          icon="🍭"
          onClick={onSelectSyllables}
        />
        <MenuButton 
          title="Desafio" 
          description="Qual é a letra?" 
          color="bg-orange-400"
          icon="⭐"
          onClick={onSelectQuiz}
        />
        <MenuButton 
          title="Montar" 
          description="Soletrar" 
          color="bg-purple-400"
          icon="🧩"
          onClick={onSelectSpelling}
        />
      </div>
    </div>
  );
};

interface MenuButtonProps {
  title: string;
  description: string;
  color: string;
  icon: string;
  onClick: () => void;
}

const MenuButton: React.FC<MenuButtonProps> = ({ title, description, color, icon, onClick }) => (
  <button 
    onClick={() => {
      audioManager.playClick();
      onClick();
    }}
    className={`group p-4 sm:p-6 rounded-3xl md:rounded-[2.5rem] text-white shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center gap-1 md:gap-3 active:scale-95 ${color} aspect-square sm:aspect-auto sm:h-full sm:min-h-[180px]`}
  >
    <div className="text-4xl sm:text-5xl md:text-6xl group-hover:scale-125 transition-transform duration-300">{icon}</div>
    <div className="mt-1">
      <h2 className="text-lg sm:text-xl md:text-2xl font-bold leading-tight">{title}</h2>
      <p className="text-[10px] sm:text-xs opacity-90 hidden sm:block">{description}</p>
    </div>
  </button>
);
