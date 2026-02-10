// Create a module-level audio context
let audioContextInstance = null;
let voicesLoaded = false;
let voices = [];

// Initialize voices
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  // Get initial voices
  voices = window.speechSynthesis.getVoices();
  
  // If no voices yet, wait for them to load
  if (voices.length === 0) {
    window.speechSynthesis.onvoiceschanged = () => {
      voices = window.speechSynthesis.getVoices();
      voicesLoaded = true;
      console.log('Voices loaded:', voices.length);
    };
  } else {
    voicesLoaded = true;
  }
}

export const playBell = () => {
  // ... (keep your existing playBell function)
  if (!audioContextInstance) {
    audioContextInstance = new (window.AudioContext || window.webkitAudioContext)();
  }
  
  const ctx = audioContextInstance;
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscillator.frequency.value = 800;
  oscillator.type = 'sine';
  gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1);
  
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + 1);
};

export const speak = (text) => {
  if (!text) return;
  
  // Extract text if it's an object
  const message = typeof text === 'string' ? text : text.name || text.toString();
  
  // Clean up any undefined or null values
  if (!message || message === 'undefined' || message === 'null') {
    return;
  }
  
  if ('speechSynthesis' in window) {
    // IMPORTANT: Cancel any ongoing speech to prevent overlap
    window.speechSynthesis.cancel();
    
    // Get fresh voices list (they might have loaded since last call)
    const availableVoices = window.speechSynthesis.getVoices();
    
    // Create utterance with the message
    const utterance = new SpeechSynthesisUtterance(message);
    
    // Configure utterance settings - SIMPLIFY FOR RELIABILITY
    utterance.rate = 1.0;  // Normal speed
    utterance.pitch = 1.0; // Normal pitch
    utterance.volume = 1.0; // Full volume
    
    // Try to select a voice, but don't overcomplicate it
    if (availableVoices.length > 0) {
      // Use the FIRST available voice (most reliable)
      utterance.voice = availableVoices[0];
      
      // Optional: Try to find a good voice, but don't fail if not found
      /*
      const preferredVoice = availableVoices.find(
        voice => 
          voice.lang.includes('en') || // English voices
          voice.name.includes('Google') // Google voices are usually good
      );
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      } else {
        utterance.voice = availableVoices[0];
      }
      */
    }
    
    // EVENT HANDLERS FOR DEBUGGING
    utterance.onstart = () => {
      console.log('Speech started:', message);
    };
    
    utterance.onend = () => {
      console.log('Speech ended:', message);
    };
    
    utterance.onerror = (event) => {
      console.error('Speech error:', event, 'for text:', message);
    };
    
    // Speak the utterance
    console.log('Attempting to speak:', message);
    window.speechSynthesis.speak(utterance);
    
  } else {
    console.warn('Speech synthesis not supported');
  }
};

// Test function to verify speech works
export const testSpeech = () => {
  console.log('Testing speech system...');
  console.log('Speech synthesis available:', 'speechSynthesis' in window);
  
  if ('speechSynthesis' in window) {
    const testVoices = window.speechSynthesis.getVoices();
    console.log('Available voices:', testVoices.length);
    console.log('Voice names:', testVoices.map(v => v.name).slice(0, 5));
    
    // Simple test
    const testUtterance = new SpeechSynthesisUtterance('Testing one two three');
    testUtterance.rate = 1.0;
    testUtterance.volume = 1.0;
    testUtterance.onstart = () => console.log('Test speech started');
    testUtterance.onend = () => console.log('Test speech ended');
    testUtterance.onerror = (e) => console.log('Test speech error:', e);
    
    window.speechSynthesis.speak(testUtterance);
  }
};