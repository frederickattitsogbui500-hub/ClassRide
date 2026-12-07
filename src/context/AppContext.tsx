import React, { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ClassItem, Settings } from '../data/timetable';
import i18n from '../i18n';
import {
  loadClasses,
  loadLanguage,
  loadOnboarded,
  loadSettings,
  saveClasses,
  saveLanguage,
  saveOnboarded,
  saveSettings,
  type AppLanguage,
} from '../lib/storage';

interface AppState {
  ready: boolean;
  onboarded: boolean;
  classes: ClassItem[];
  settings: Settings;
  /** App language ('en' | 'fr'), persisted in AsyncStorage. */
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => Promise<void>;
  addClass: (cls: ClassItem) => void;
  removeClass: (id: string) => void;
  /** Start setup with a blank timetable (demo visitors entering their own classes). */
  startOwnTimetable: () => void;
  updateSettings: (patch: Partial<Settings>) => void;
  completeOnboarding: () => void;
  restartOnboarding: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
  const [language, setLanguageState] = useState<AppLanguage>('en');
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [settings, setSettings] = useState<Settings>({
    school: '',
    homeAddress: '',
    city: '',
    transitSystem: '',
    travelMode: 'bus',
    travelMinutes: 85,
    bufferMinutes: 10,
    prestoBalance: '',
    prestoUpdatedAt: null,
  });

  useEffect(() => {
    (async () => {
      const [loadedClasses, loadedSettings, loadedOnboarded, loadedLanguage] = await Promise.all([
        loadClasses(),
        loadSettings(),
        loadOnboarded(),
        loadLanguage(),
      ]);
      setClasses(loadedClasses);
      setSettings(loadedSettings);
      setOnboarded(loadedOnboarded);
      setLanguageState(loadedLanguage);
      await i18n.changeLanguage(loadedLanguage);
      setReady(true);
    })();
  }, []);

  const setLanguage = useCallback(async (lang: AppLanguage) => {
    setLanguageState(lang);
    await i18n.changeLanguage(lang);
    await saveLanguage(lang);
  }, []);

  const addClass = (cls: ClassItem) => {
    setClasses((prev) => {
      const next = [...prev, cls].sort((a, b) => a.day - b.day || a.startMin - b.startMin);
      void saveClasses(next);
      return next;
    });
  };

  const removeClass = (id: string) => {
    setClasses((prev) => {
      const next = prev.filter((c) => c.id !== id);
      void saveClasses(next);
      return next;
    });
  };

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      void saveSettings(next);
      return next;
    });
  }, []);

  const startOwnTimetable = useCallback(() => {
    // Blank slate for someone trying the demo with their own classes:
    // clear the seeded classes (stored as an empty list, so it stays empty
    // on the next launch) and clear the pre-filled school so step 2 starts
    // empty too. Settings like travel time stay as they are.
    setClasses([]);
    void saveClasses([]);
    updateSettings({ school: '' });
  }, [updateSettings]);

  const completeOnboarding = () => {
    setOnboarded(true);
    void saveOnboarded(true);
  };

  const restartOnboarding = () => {
    setOnboarded(false);
    void saveOnboarded(false);
  };

  const value = useMemo<AppState>(
    () => ({
      ready,
      onboarded,
      classes,
      settings,
      language,
      setLanguage,
      addClass,
      removeClass,
      startOwnTimetable,
      updateSettings,
      completeOnboarding,
      restartOnboarding,
    }),
    [ready, onboarded, classes, settings, language, setLanguage, startOwnTimetable, updateSettings],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
