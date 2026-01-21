
export interface AlphabetItem {
  letter: string;
  word: string;
  icon: string;
  color: string;
}

export interface SyllableWord {
  s1: string;
  s2: string;
  full: string;
  icon: string;
  color: string;
}

export const ALPHABET_DATA: AlphabetItem[] = [
  { letter: 'A', word: 'ABELHA', icon: '🐝', color: 'bg-red-400' },
  { letter: 'B', word: 'BOLA', icon: '⚽', color: 'bg-blue-400' },
  { letter: 'C', word: 'CASA', icon: '🏠', color: 'bg-green-400' },
  { letter: 'D', word: 'DADO', icon: '🎲', color: 'bg-yellow-400' },
  { letter: 'E', word: 'ELEFANTE', icon: '🐘', color: 'bg-purple-400' },
  { letter: 'F', word: 'FOCA', icon: '🦭', color: 'bg-pink-400' },
  { letter: 'G', word: 'GATO', icon: '🐱', color: 'bg-orange-400' },
  { letter: 'H', word: 'HIPOPÓTAMO', icon: '🦛', color: 'bg-indigo-400' },
  { letter: 'I', word: 'IGREJA', icon: '⛪', color: 'bg-cyan-400' },
  { letter: 'J', word: 'JACARÉ', icon: '🐊', color: 'bg-teal-400' },
  { letter: 'K', word: 'KIWI', icon: '🥝', color: 'bg-lime-400' },
  { letter: 'L', word: 'LEÃO', icon: '🦁', color: 'bg-rose-400' },
  { letter: 'M', word: 'MACACO', icon: '🐒', color: 'bg-amber-400' },
  { letter: 'N', word: 'NAVIO', icon: '🚢', color: 'bg-sky-400' },
  { letter: 'O', word: 'OVO', icon: '🥚', color: 'bg-orange-500' },
  { letter: 'P', word: 'PATO', icon: '🦆', color: 'bg-blue-500' },
  { letter: 'Q', word: 'QUEIJO', icon: '🧀', color: 'bg-yellow-500' },
  { letter: 'R', word: 'RATO', icon: '🐭', color: 'bg-slate-400' },
  { letter: 'S', word: 'SAPO', icon: '🐸', color: 'bg-green-500' },
  { letter: 'T', word: 'TARTARUGA', icon: '🐢', color: 'bg-emerald-400' },
  { letter: 'U', word: 'UVA', icon: '🍇', color: 'bg-violet-400' },
  { letter: 'V', word: 'VACA', icon: '🐄', color: 'bg-red-300' },
  { letter: 'W', word: 'WAFER', icon: '🧇', color: 'bg-yellow-600' },
  { letter: 'X', word: 'XÍCARA', icon: '☕', color: 'bg-fuchsia-400' },
  { letter: 'Y', word: 'YAKISSOBA', icon: '🍜', color: 'bg-orange-600' },
  { letter: 'Z', word: 'ZEBRA', icon: '🦓', color: 'bg-neutral-400' },
];

export const SYLLABLE_WORDS: SyllableWord[] = [
  { s1: 'BA', s2: 'LA', full: 'BALA', icon: '🍬', color: 'bg-pink-400' },
  { s1: 'CA', s2: 'SA', full: 'CASA', icon: '🏠', color: 'bg-orange-400' },
  { s1: 'PA', s2: 'TO', full: 'PATO', icon: '🦆', color: 'bg-yellow-400' },
  { s1: 'BO', s2: 'LA', full: 'BOLA', icon: '⚽', color: 'bg-blue-400' },
  { s1: 'GA', s2: 'TO', full: 'GATO', icon: '🐱', color: 'bg-amber-400' },
  { s1: 'MA', s2: 'LA', full: 'MALA', icon: '💼', color: 'bg-purple-400' },
  { s1: 'VA', s2: 'CA', full: 'VACA', icon: '🐄', color: 'bg-emerald-400' },
  { s1: 'DA', s2: 'DO', full: 'DADO', icon: '🎲', color: 'bg-red-400' },
  { s1: 'LU', s2: 'A', full: 'LUA', icon: '🌙', color: 'bg-indigo-400' },
  { s1: 'SU', s2: 'CO', full: 'SUCO', icon: '🍹', color: 'bg-orange-500' },
];

export const SPELLING_WORDS: AlphabetItem[] = [
  // 3 Letras
  { letter: 'O', word: 'OVO', icon: '🥚', color: 'bg-orange-400' },
  { letter: 'U', word: 'UVA', icon: '🍇', color: 'bg-violet-400' },
  { letter: 'S', word: 'SOL', icon: '☀️', color: 'bg-yellow-400' },
  { letter: 'L', word: 'LUA', icon: '🌙', color: 'bg-blue-300' },
  { letter: 'M', word: 'MÃO', icon: '✋', color: 'bg-orange-300' },
  { letter: 'P', word: 'PÃO', icon: '🍞', color: 'bg-amber-400' },
  { letter: 'R', word: 'RIO', icon: '🌊', color: 'bg-blue-500' },
  // 4 Letras
  { letter: 'B', word: 'BOLA', icon: '⚽', color: 'bg-blue-400' },
  { letter: 'B', word: 'BOLO', icon: '🎂', color: 'bg-pink-300' },
  { letter: 'C', word: 'CASA', icon: '🏠', color: 'bg-green-400' },
  { letter: 'C', word: 'COPO', icon: '🥤', color: 'bg-red-300' },
  { letter: 'D', word: 'DADO', icon: '🎲', color: 'bg-yellow-400' },
  { letter: 'D', word: 'DOCE', icon: '🍬', color: 'bg-pink-400' },
  { letter: 'F', word: 'FOCA', icon: '🦭', color: 'bg-cyan-400' },
  { letter: 'F', word: 'FOGO', icon: '🔥', color: 'bg-orange-600' },
  { letter: 'G', word: 'GATO', icon: '🐱', color: 'bg-orange-400' },
  { letter: 'G', word: 'GELO', icon: '🧊', color: 'bg-sky-200' },
  { letter: 'I', word: 'ILHA', icon: '🏝️', color: 'bg-blue-400' },
  { letter: 'J', word: 'JOGO', icon: '🎮', color: 'bg-purple-500' },
  { letter: 'L', word: 'LOBO', icon: '🐺', color: 'bg-slate-500' },
  { letter: 'L', word: 'LEÃO', icon: '🦁', color: 'bg-amber-500' },
  { letter: 'M', word: 'MULA', icon: '🐴', color: 'bg-amber-700' },
  { letter: 'N', word: 'NAVIO', icon: '🚢', color: 'bg-sky-400' },
  { letter: 'O', word: 'OURO', icon: '💰', color: 'bg-yellow-500' },
  { letter: 'O', word: 'OLHO', icon: '👁️', color: 'bg-slate-200' },
  { letter: 'P', word: 'PATO', icon: '🦆', color: 'bg-green-600' },
  { letter: 'P', word: 'PIPA', icon: '🪁', color: 'bg-red-400' },
  { letter: 'R', word: 'RATO', icon: '🐭', color: 'bg-slate-400' },
  { letter: 'R', word: 'RODA', icon: '🛞', color: 'bg-neutral-600' },
  { letter: 'S', word: 'SAPO', icon: '🐸', color: 'bg-emerald-500' },
  { letter: 'S', word: 'SUCO', icon: '🍹', color: 'bg-orange-500' },
  { letter: 'T', word: 'TATU', icon: '🦦', color: 'bg-amber-600' },
  { letter: 'T', word: 'TELA', icon: '📺', color: 'bg-blue-600' },
  { letter: 'T', word: 'TREM', icon: '🚂', color: 'bg-zinc-500' },
  { letter: 'U', word: 'URSO', icon: '🐻', color: 'bg-orange-900' },
  { letter: 'V', word: 'VACA', icon: '🐄', color: 'bg-neutral-100' },
  { letter: 'V', word: 'VELA', icon: '🕯️', color: 'bg-yellow-200' },
  { letter: 'X', word: 'XALE', icon: '🧣', color: 'bg-red-500' },
  { letter: 'Z', word: 'ZEBU', icon: '🐂', color: 'bg-amber-800' },
  { letter: 'Z', word: 'ZERO', icon: '0️⃣', color: 'bg-neutral-400' },
  // 5 Letras
  { letter: 'P', word: 'PEIXE', icon: '🐟', color: 'bg-cyan-500' },
  { letter: 'N', word: 'NAVIO', icon: '🚢', color: 'bg-blue-600' },
  { letter: 'L', word: 'LIMÃO', icon: '🍋', color: 'bg-lime-500' },
  { letter: 'P', word: 'PUDIM', icon: '🍮', color: 'bg-amber-300' },
  { letter: 'H', word: 'HARPA', icon: '🪄', color: 'bg-yellow-100' },
];
