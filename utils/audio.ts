
class AudioManager {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private isMusicPlaying: boolean = false;
  private melodyTimeout: number | null = null;
  private musicEnabled: boolean = true;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.musicGain = this.ctx.createGain();
      this.musicGain.connect(this.ctx.destination);
      this.musicGain.gain.setValueAtTime(0.03, this.ctx.currentTime); // Volume bem baixo para a música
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

  // Melodia simples e calma em loop
  private playMelodyStep(step: number) {
    if (!this.isMusicPlaying || !this.ctx || !this.musicEnabled) return;

    const melody = [
      261.63, 329.63, 392.00, 329.63, // C4, E4, G4, E4
      293.66, 349.23, 440.00, 349.23, // D4, F4, A4, F4
      261.63, 329.63, 392.00, 523.25, // C4, E4, G4, C5
      392.00, 349.23, 329.63, 293.66  // G4, F4, E4, D4
    ];

    const freq = melody[step % melody.length];
    
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    
    osc.type = 'triangle'; // Som mais suave que 'sine' ou 'square'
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
    }, 600); // Ritmo calmo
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

  getIsMusicEnabled() {
    return this.musicEnabled;
  }

  playClick() {
    this.createOscillator(800, 'sine', 0.1, 0.1);
  }

  playSuccess() {
    this.createOscillator(523.25, 'sine', 0.3, 0.1); // C5
    setTimeout(() => this.createOscillator(659.25, 'sine', 0.4, 0.1), 100); // E5
  }

  playError() {
    this.createOscillator(150, 'sawtooth', 0.3, 0.05);
  }

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      setTimeout(() => this.createOscillator(freq, 'sine', 0.6, 0.08), i * 150);
    });
  }
}

export const audioManager = new AudioManager();
