import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Settings, Globe, Volume2, Palette, Save } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { Language } from "@/lib/translations";
import { Theme } from "@/lib/themeService";

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface SettingsData {
  language: Language;
  narrationEnabled: boolean;
  theme: Theme;
}

const SettingsDialog = ({ open, onOpenChange }: SettingsDialogProps) => {
  const { toast } = useToast();
  const { language, setLanguage, narrationEnabled, setNarrationEnabled, theme, setTheme, t, speak } = useLanguage();
  
  const [settings, setSettings] = useState<SettingsData>({
    language: language,
    narrationEnabled: narrationEnabled,
    theme: theme
  });

  // Update local state when context changes
  useEffect(() => {
    setSettings({
      language,
      narrationEnabled,
      theme
    });
  }, [language, narrationEnabled, theme]);

  // Narrate dialog opening
  useEffect(() => {
    if (open && narrationEnabled) {
      speak(t.settings.title);
    }
  }, [open]);

  // Save settings
  const handleSaveSettings = () => {
    try {
      // Update context (which also saves to localStorage)
      setLanguage(settings.language);
      setNarrationEnabled(settings.narrationEnabled);
      setTheme(settings.theme);

      // Narrate success
      if (settings.narrationEnabled) {
        speak(t.settings.settingsSaved);
      }

      toast({
        title: t.settings.settingsSaved,
        description: t.settings.settingsSavedDesc,
      });
      
      onOpenChange(false);
    } catch (error) {
      toast({
        title: t.settings.saveFailed,
        description: t.settings.saveFailedDesc,
        variant: "destructive",
      });
    }
  };

  // Handle dialog close with narration
  const handleClose = (isOpen: boolean) => {
    if (!isOpen && narrationEnabled) {
      speak(t.narration.settingsClosed);
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-calm rounded-full">
              <Settings className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-2xl">{t.settings.title}</DialogTitle>
              <DialogDescription>
                {t.settings.description}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-6">
          {/* Language Selection */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              <Label htmlFor="language" className="text-base font-semibold">
                {t.settings.language}
              </Label>
            </div>
            <Select
              value={settings.language}
              onValueChange={(value) => {
                setSettings({ ...settings, language: value as Language });
                if (narrationEnabled) speak(value === 'en' ? 'English' : 'हिन्दी');
              }}
            >
              <SelectTrigger id="language" className="w-full">
                <SelectValue placeholder={t.settings.selectLanguage} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              {t.settings.languageDescription}
            </p>
          </div>

          {/* Narration Toggle */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-primary" />
                <Label htmlFor="narration" className="text-base font-semibold">
                  {t.settings.enableNarration}
                </Label>
              </div>
              <Switch
                id="narration"
                checked={settings.narrationEnabled}
                onCheckedChange={(checked) => {
                  setSettings({ ...settings, narrationEnabled: checked });
                  if (checked) {
                    const msg = settings.language === 'hi' ? 'वर्णन सक्षम' : 'Narration enabled';
                    setTimeout(() => speak(msg), 100);
                  }
                }}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              {t.settings.narrationDescription}
            </p>
          </div>

          {/* Theme Selection */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              <Label htmlFor="theme" className="text-base font-semibold">
                {t.settings.theme}
              </Label>
            </div>
            <Select
              value={settings.theme}
              onValueChange={(value) => {
                setSettings({ ...settings, theme: value as Theme });
                if (narrationEnabled) {
                  const themeNames = { light: t.settings.light, dark: t.settings.dark, child: t.settings.child };
                  speak(themeNames[value as Theme]);
                }
              }}
            >
              <SelectTrigger id="theme" className="w-full">
                <SelectValue placeholder={t.settings.selectTheme} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">{t.settings.light}</SelectItem>
                <SelectItem value="dark">{t.settings.dark}</SelectItem>
                <SelectItem value="child">{t.settings.child}</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              {t.settings.themeDescription}
            </p>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button 
            variant="outline" 
            onClick={() => {
              if (narrationEnabled) {
                speak(t.settings.cancel);
                setTimeout(() => speak(t.narration.settingsClosed), 500);
              }
              onOpenChange(false);
            }}
          >
            {t.settings.cancel}
          </Button>
          <Button 
            onClick={handleSaveSettings} 
            className="gap-2"
            onMouseEnter={() => narrationEnabled && speak(t.settings.saveSettings)}
          >
            <Save className="h-4 w-4" />
            {t.settings.saveSettings}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SettingsDialog;
