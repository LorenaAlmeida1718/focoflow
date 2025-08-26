// Sound utility functions for timer notifications
export const playSound = (type: 'start' | 'end') => {
  // Create audio context for better browser compatibility
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  if (type === 'start') {
    // Play a gentle start sound (ascending notes)
    playTone(audioContext, 440, 0.1, 0.1); // A4
    setTimeout(() => playTone(audioContext, 554.37, 0.1, 0.1), 100); // C#5
  } else {
    // Play completion sound (3 gentle chimes)
    playTone(audioContext, 523.25, 0.2, 0.15); // C5
    setTimeout(() => playTone(audioContext, 659.25, 0.2, 0.15), 200); // E5
    setTimeout(() => playTone(audioContext, 783.99, 0.2, 0.15), 400); // G5
  }
};

const playTone = (audioContext: AudioContext, frequency: number, duration: number, volume: number = 0.1) => {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0, audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
  gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
};