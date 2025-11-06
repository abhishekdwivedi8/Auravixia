// Narration service using Web Speech API
export class NarrationService {
  private synth: SpeechSynthesis | null = null;
  private enabled: boolean = false;
  private language: string = 'en-US';
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadSettings();
    }
  }

  private loadSettings() {
    try {
      const settings = localStorage.getItem('app_settings');
      if (settings) {
        const parsed = JSON.parse(settings);
        this.enabled = parsed.narrationEnabled || false;
        this.language = this.getVoiceLanguage(parsed.language || 'en');
      }
    } catch (error) {
      console.error('Failed to load narration settings:', error);
    }
  }

  private getVoiceLanguage(lang: string): string {
    const languageMap: Record<string, string> = {
      'en': 'en-US',
      'hi': 'hi-IN',
      'es': 'es-ES',
      'fr': 'fr-FR',
      'de': 'de-DE',
      'zh': 'zh-CN',
      'ja': 'ja-JP',
      'ar': 'ar-SA',
    };
    return languageMap[lang] || 'en-US';
  }

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  public setLanguage(language: string) {
    this.language = this.getVoiceLanguage(language);
  }

  public isEnabled(): boolean {
    return this.enabled && this.synth !== null;
  }

  public speak(text: string, options?: { rate?: number; pitch?: number; volume?: number }) {
    if (!this.isEnabled() || !this.synth || !text) {
      return;
    }

    // Cancel any ongoing speech
    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = this.language;
    utterance.rate = options?.rate || 1.0;
    utterance.pitch = options?.pitch || 1.0;
    utterance.volume = options?.volume || 1.0;

    // Try to find a voice that matches the language
    const voices = this.synth.getVoices();
    const voice = voices.find(v => v.lang.startsWith(this.language.split('-')[0]));
    if (voice) {
      utterance.voice = voice;
    }

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  public pause() {
    if (this.synth && this.synth.speaking) {
      this.synth.pause();
    }
  }

  public resume() {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
    }
  }

  public isSpeaking(): boolean {
    return this.synth?.speaking || false;
  }

  // Narrate specific UI elements
  public narrateWelcome(userName: string) {
    const text = this.language.startsWith('hi') 
      ? `वापसी पर स्वागत है ${userName}`
      : `Welcome back ${userName}`;
    this.speak(text);
  }

  public narrateButton(buttonText: string) {
    this.speak(buttonText);
  }

  public narrateNotification(title: string, description: string) {
    this.speak(`${title}. ${description}`);
  }

  public narrateTherapyStart(therapyName: string) {
    const text = this.language.startsWith('hi')
      ? `${therapyName} सत्र शुरू हो रहा है`
      : `Starting ${therapyName} session`;
    this.speak(text);
  }

  public narrateTherapyComplete(therapyName: string) {
    const text = this.language.startsWith('hi')
      ? `${therapyName} सत्र पूर्ण हुआ`
      : `${therapyName} session completed`;
    this.speak(text);
  }
}

// Singleton instance
export const narrationService = new NarrationService();
