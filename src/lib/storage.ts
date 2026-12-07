import AsyncStorage from '@react-native-async-storage/async-storage';
import { ClassItem, SEED_CLASSES, Settings, DEFAULT_SETTINGS } from '../data/timetable';

const CLASSES_KEY = 'classride.classes.v1';
const SETTINGS_KEY = 'classride.settings.v1';
const ONBOARDED_KEY = 'classride.onboarded.v1';

export async function loadClasses(): Promise<ClassItem[]> {
  try {
    const raw = await AsyncStorage.getItem(CLASSES_KEY);
    // No saved list yet: first launch, seed with the demo timetable.
    if (!raw) return SEED_CLASSES;
    const parsed = JSON.parse(raw) as ClassItem[];
    if (!Array.isArray(parsed)) return SEED_CLASSES;
    // A saved empty list is deliberate (e.g. "Use your own timetable") —
    // keep it empty instead of re-seeding.
    return parsed;
  } catch {
    return SEED_CLASSES;
  }
}

export async function saveClasses(classes: ClassItem[]): Promise<void> {
  await AsyncStorage.setItem(CLASSES_KEY, JSON.stringify(classes));
}

export async function loadSettings(): Promise<Settings> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<Settings>) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings: Settings): Promise<void> {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export async function loadOnboarded(): Promise<boolean> {
  try {
    return (await AsyncStorage.getItem(ONBOARDED_KEY)) === 'true';
  } catch {
    return false;
  }
}

export async function saveOnboarded(value: boolean): Promise<void> {
  await AsyncStorage.setItem(ONBOARDED_KEY, value ? 'true' : 'false');
}

const LANGUAGE_KEY = 'classride.language.v1';

export type AppLanguage = 'en' | 'fr';

export async function saveLanguage(lang: AppLanguage): Promise<void> {
  try {
    await AsyncStorage.setItem(LANGUAGE_KEY, lang);
  } catch {
    // Ignore storage write errors in restricted/offline web contexts
  }
}

export async function loadLanguage(): Promise<AppLanguage> {
  try {
    const saved = await AsyncStorage.getItem(LANGUAGE_KEY);
    return saved === 'fr' ? 'fr' : 'en';
  } catch {
    return 'en';
  }
}
