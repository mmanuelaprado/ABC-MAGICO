
class AudioManager {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private isMusicPlaying: boolean = false;
  private melodyTimeout: number | null = null;
  private musicEnabled: boolean = true;
  private voiceEnabled: boolean = true;
  private lastSpokenText: string = '';
  private lastSpokenTime: number = 0;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        this.voices = window.speechSynthesis.getVoices();
      };
      window.speechSynthesis.onvoiceschanged = loadVoices;
      loadVoices();
    }
  }

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.musicGain = this.ctx.createGain();
      this.musicGain.connect(this.ctx.destination);
      this.musicGain.gain.setValueAtTime(0.03, this.ctx.currentTime);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private createOscillator(freq: number, type: OscillatorType, duration: number, volume: number = 0.1) {
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  private playMelodyStep(step: number) {
    if (!this.isMusicPlaying || !this.ctx || !this.musicEnabled) return;

    const melody = [
      261.63, 329.63, 392.00, 329.63,
      293.66, 349.23, 440.00, 349.23,
      261.63, 329.63, 392.00, 523.25,
      392.00, 349.23, 329.63, 293.66
    ];

    const freq = melody[step % melody.length];
    
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    
    noteGain.gain.setValueAtTime(0, this.ctx.currentTime);
    noteGain.gain.linearRampToValueAtTime(0.05, this.ctx.currentTime + 0.1);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
    
    osc.connect(noteGain);
    noteGain.connect(this.musicGain!);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.6);

    this.melodyTimeout = window.setTimeout(() => {
      this.playMelodyStep(step + 1);
    }, 600);
  }

  startBackgroundMusic() {
    this.init();
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    this.playMelodyStep(0);
  }

  stopBackgroundMusic() {
    this.isMusicPlaying = false;
    if (this.melodyTimeout) {
      clearTimeout(this.melodyTimeout);
      this.melodyTimeout = null;
    }
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicEnabled) {
      this.startBackgroundMusic();
    } else {
      this.stopBackgroundMusic();
    }
    return this.musicEnabled;
  }

  toggleVoice() {
    this.voiceEnabled = !this.voiceEnabled;
    if (!this.voiceEnabled) {
      window.speechSynthesis.cancel();
    }
    return this.voiceEnabled;
  }

  getIsVoiceEnabled() {
    return this.voiceEnabled;
  }

  speak(text: string, rate: number = 1.0) {
    if (!this.voiceEnabled || !('speechSynthesis' in window)) return;

    const now = Date.now();
    if (this.lastSpokenText === text && now - this.lastSpokenTime < 1000) return;

    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    
    // Pitch ligeiramente elevado e rate dinâmico para parecer mais entusiasta
    utterance.pitch = 1.3; 
    utterance.rate = rate * 1.05; 
    utterance.volume = 1.0;

    if (this.voices.length === 0) {
      this.voices = window.speechSynthesis.getVoices();
    }

    const ptVoices = this.voices.filter(v => v.lang.startsWith('pt-BR'));
    
    // Procura por vozes de alta fidelidade (Google, Neural ou Natural)
    const selectedVoice = 
      ptVoices.find(v => v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Neural')) ||
      ptVoices.find(v => v.name.includes('Maria') || v.name.includes('Luciana') || v.name.includes('Francisca')) ||
      ptVoices.find(v => v.name.toLowerCase().includes('female')) ||
      ptVoices[0];
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    this.lastSpokenText = text;
    this.lastSpokenTime = now;
    
    // Pequeno delay para garantir que o cancelamento anterior foi processado
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 50);
  }

  getIsMusicEnabled() {
    return this.musicEnabled;
  }

  playClick() {
    this.createOscillator(800, 'sine', 0.1, 0.1);
  }

  playSuccess() {
    this.createOscillator(523.25, 'sine', 0.3, 0.1);
    setTimeout(() => this.createOscillator(659.25, 'sine', 0.4, 0.1), 100);
  }

  playError() {
    this.createOscillator(150, 'sawtooth', 0.3, 0.05);
  }

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      setTimeout(() => this.createOscillator(freq, 'sine', 0.6, 0.08), i * 150);
    });
  }
}

export const audioManager = new AudioManager();
