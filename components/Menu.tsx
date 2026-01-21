
import React from 'react';
import { audioManager } from '../utils/audio';

interface MenuProps {
  onSelectLearn: () => void;
  onSelectQuiz: () => void;
  onSelectSpelling: () => void;
}

export const Menu: React.FC<MenuProps> = ({ onSelectLearn, onSelectQuiz, onSelectSpelling }) => {
  return (
    <div className="text-center w-full max-w-2xl">
      <h1 className="text-5xl md:text-7xl font-bold text-blue-600 mb-2 drop-shadow-sm">
        ABC <span className="text-pink-500">Mágico</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-500 font-medium mb-12">Onde aprender as letras é uma aventura!</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MenuButton 
          title="Aprender" 
          description="Conheça as letras" 
          color="bg-green-400"
          icon="🎨"
          onClick={onSelectLearn}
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
          description="Forme as palavras" 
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
    className={`group p-6 rounded-[2rem] text-white shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center gap-3 active:scale-95 ${color}`}
  >
    <div className="text-6xl group-hover:scale-125 transition-transform duration-300 mb-2">{icon}</div>
    <div>
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-sm opacity-90">{description}</p>
    </div>
  </button>
);
