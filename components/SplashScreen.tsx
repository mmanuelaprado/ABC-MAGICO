
import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  const [showLetters, setShowLetters] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowLetters(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center overflow-hidden rounded-[2.5rem] md:rounded-[3rem]">
      {/* Fundo Colorido e Vibrante */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-blue-200 to-green-200 -z-10 animate-pulse duration-[10s]"></div>
      
      {/* Nuvens e Sol Decorativos */}
      <div className="absolute top-10 right-10 text-7xl md:text-9xl animate-pulse opacity-80 pointer-events-none">☀️</div>
      <div className="absolute top-20 left-10 text-6xl md:text-8xl opacity-60 animate-[float_6s_ease-in-out_infinite] pointer-events-none">☁️</div>
      <div className="absolute top-40 right-1/4 text-5xl md:text-7xl opacity-40 animate-[float_8s_ease-in-out_infinite] pointer-events-none">☁️</div>
      
      {/* Elementos Lúdicos Flutuantes */}
      <div className="absolute bottom-20 left-10 text-6xl animate-bounce delay-75 opacity-80 pointer-events-none">🧸</div>
      <div className="absolute bottom-32 right-12 text-6xl animate-bounce delay-300 opacity-80 pointer-events-none">🎨</div>
      <div className="absolute top-1/2 left-8 text-5xl animate-[float_4s_ease-in-out_infinite] opacity-60 pointer-events-none">🦋</div>
      <div className="absolute top-1/3 right-8 text-5xl animate-[float_5s_ease-in-out_infinite] opacity-60 pointer-events-none">🎈</div>
      <div className="absolute bottom-10 left-1/3 text-5xl opacity-40 animate-pulse pointer-events-none">🌈</div>

      <div className="z-10 flex flex-col items-center px-4">
        {/* Logo ABC com Sombras e Animação de Pular */}
        <div className="flex gap-4 mb-2 drop-shadow-[0_10px_10px_rgba(0,0,0,0.1)]">
          <span className={`text-8xl sm:text-9xl md:text-[12rem] font-black text-blue-500 transition-all duration-700 transform ${showLetters ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-32 opacity-0 scale-50'} hover:scale-110 cursor-default select-none`}>A</span>
          <span className={`text-8xl sm:text-9xl md:text-[12rem] font-black text-rose-500 transition-all duration-700 delay-150 transform ${showLetters ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-32 opacity-0 scale-50'} hover:scale-110 cursor-default select-none`}>B</span>
          <span className={`text-8xl sm:text-9xl md:text-[12rem] font-black text-yellow-400 transition-all duration-700 delay-300 transform ${showLetters ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-32 opacity-0 scale-50'} hover:scale-110 cursor-default select-none`}>C</span>
        </div>

        <h1 className={`text-5xl sm:text-7xl md:text-8xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.2)] mb-12 transition-all duration-1000 delay-500 title-sway ${showLetters ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
          Mágico
        </h1>

        {/* Botão de Início Gigante e Chamativo */}
        <div className={`transition-all duration-1000 delay-700 ${showLetters ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button
            onClick={onStart}
            className={`
              relative group px-12 sm:px-20 py-6 sm:py-8 bg-orange-500 text-white rounded-[4rem] text-4xl sm:text-6xl font-black 
              shadow-[0_15px_0_rgb(194,65,12)] hover:shadow-[0_10px_0_rgb(194,65,12)] hover:translate-y-[5px] 
              active:shadow-none active:translate-y-[15px] transition-all duration-200 
              transform hover:scale-110 border-8 border-white flex items-center gap-4
            `}
          >
            <span>JOGAR</span>
            <span className="text-5xl sm:text-7xl animate-bounce">🚀</span>
          </button>
          
          <p className="mt-8 text-blue-700 font-black text-xl sm:text-2xl tracking-[0.1em] uppercase animate-pulse drop-shadow-sm">
            Toque para aprender!
          </p>
        </div>
      </div>

      {/* Graminha no fundo */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-green-400/40 rounded-t-[50%] scale-x-125 -z-5"></div>
    </div>
  );
};
