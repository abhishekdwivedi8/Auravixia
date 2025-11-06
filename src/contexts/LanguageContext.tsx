import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, Translations, getTranslation } from '@/lib/translations';
import { narrationService } from '@/lib/narrationService';
import { themeService, Theme } from '@/lib/themeService';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  narrationEnabled: boolean;
  setNarrationEnabled: (enabled: boolean) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  speak: (text: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [narrationEnabled, setNarrationEnabledState] = useState(false);
  const [theme, setThemeState] = useState<Theme>('light');
  const [translations, setTranslations] = useState<Translations>(getTranslation('en'));

  // Load settings on mount
  useEffect(() => {
    try {
      const settings = localStorage.getItem('app_settings');
      if (settings) {
        const parsed = JSON.parse(settings);
        if (parsed.language) {
          setLanguageState(parsed.language);
          setTranslations(getTranslation(parsed.language));
        }
        if (parsed.narrationEnabled !== undefined) {
          setNarrationEnabledState(parsed.narrationEnabled);
          narrationService.setEnabled(parsed.narrationEnabled);
        }
        if (parsed.theme) {
          setThemeState(parsed.theme);
          themeService.applyTheme(parsed.theme);
        }
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setTranslations(getTranslation(lang));
    narrationService.setLanguage(lang);
    
    // Save to localStorage
    try {
      const settings = localStorage.getItem('app_settings');
      const parsed = settings ? JSON.parse(settings) : {};
      parsed.language = lang;
      localStorage.setItem('app_settings', JSON.stringify(parsed));
    } catch (error) {
      console.error('Failed to save language:', error);
    }
  };

  const setNarrationEnabled = (enabled: boolean) => {
    setNarrationEnabledState(enabled);
    narrationService.setEnabled(enabled);
    
    // Save to localStorage
    try {
      const settings = localStorage.getItem('app_settings');
      const parsed = settings ? JSON.parse(settings) : {};
      parsed.narrationEnabled = enabled;
      localStorage.setItem('app_settings', JSON.stringify(parsed));
    } catch (error) {
      console.error('Failed to save narration setting:', error);
    }
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    themeService.setTheme(newTheme);
  };

  const speak = (text: string) => {
    if (narrationEnabled) {
      narrationService.speak(text);
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations,
        narrationEnabled,
        setNarrationEnabled,
        theme,
        setTheme,
        speak,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
