import React, { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ClassItem, Settings } from '../data/timetable';
import {
  loadClasses,
  loadOnboarded,
  loadSettings,
  saveClasses,
  saveOnboarded,
  saveSettings,
} from '../lib/storage';

interface AppState {
  ready: boolean;
  onboarded: boolean;
  classes: ClassItem[];
  settings: Settings;
  addClass: (cls: ClassItem) => void;
  removeClass: (id: string) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  completeOnboarding: () => void;
  restartOnboarding: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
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
      const [loadedClasses, loadedSettings, loadedOnboarded] = await Promise.all([
        loadClasses(),
        loadSettings(),
        loadOnboarded(),
      ]);
      setClasses(loadedClasses);
      setSettings(loadedSettings);
      setOnboarded(loadedOnboarded);
      setReady(true);
    })();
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

  const updateSettings = (patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      void saveSettings(next);
      return next;
    });
  };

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
      addClass,
      removeClass,
      updateSettings,
      completeOnboarding,
      restartOnboarding,
    }),
    [ready, onboarded, classes, settings],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
