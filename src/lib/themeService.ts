// Theme service for managing light/dark/child themes
export type Theme = 'light' | 'dark' | 'child';

export class ThemeService {
  private currentTheme: Theme = 'light';
  private mediaQuery: MediaQueryList | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      this.loadTheme();
      this.setupMediaQueryListener();
    }
  }

  private loadTheme() {
    try {
      const settings = localStorage.getItem('app_settings');
      if (settings) {
        const parsed = JSON.parse(settings);
        this.currentTheme = parsed.theme || 'light';
        this.applyTheme(this.currentTheme);
      }
    } catch (error) {
      console.error('Failed to load theme:', error);
    }
  }

  private setupMediaQueryListener() {
    // Media query listener removed - only manual theme switching supported
  }

  public applyTheme(theme: Theme) {
    this.currentTheme = theme;

    // Remove all theme classes first
    document.documentElement.classList.remove('dark', 'child-theme');

    switch (theme) {
      case 'light':
        // Light theme is default, no class needed
        break;
      case 'dark':
        document.documentElement.classList.add('dark');
        break;
      case 'child':
        document.documentElement.classList.add('child-theme');
        break;
    }
  }

  public setTheme(theme: Theme) {
    this.applyTheme(theme);
    
    // Save to localStorage
    try {
      const settings = localStorage.getItem('app_settings');
      const parsed = settings ? JSON.parse(settings) : {};
      parsed.theme = theme;
      localStorage.setItem('app_settings', JSON.stringify(parsed));
    } catch (error) {
      console.error('Failed to save theme:', error);
    }
  }

  public getTheme(): Theme {
    return this.currentTheme;
  }

  public isDarkMode(): boolean {
    return document.documentElement.classList.contains('dark');
  }

  public toggleTheme() {
    const newTheme = this.isDarkMode() ? 'light' : 'dark';
    this.setTheme(newTheme);
  }
}

// Singleton instance
export const themeService = new ThemeService();
