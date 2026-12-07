import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { colors, fontSize } from '../theme';
import { Chip, Field, PrimaryButton, SecondaryButton, SectionTitle } from '../components/ui';
import { useApp } from '../context/AppContext';
import { TRANSIT_SYSTEMS, TRAVEL_MODES, type TravelMode } from '../data/timetable';
import { isFirebaseConfigured } from '../lib/firebase';
import type { AppLanguage } from '../lib/storage';

const LANGUAGE_OPTIONS: { code: AppLanguage; label: string }[] = [
  { code: 'en', label: 'English (EN)' },
  { code: 'fr', label: 'French (FR)' },
];

export default function SettingsScreen() {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const { settings, updateSettings, restartOnboarding, language, setLanguage } = useApp();

  const [homeAddress, setHomeAddress] = useState(settings.homeAddress);
  const [city, setCity] = useState(settings.city);
  const [travelMode, setTravelMode] = useState<TravelMode>(settings.travelMode);
  const [travelMinutes, setTravelMinutes] = useState(String(settings.travelMinutes));
  const [bufferMinutes, setBufferMinutes] = useState(String(settings.bufferMinutes));
  const [transitSystem, setTransitSystem] = useState(settings.transitSystem);

  const handleSave = () => {
    const travel = parseInt(travelMinutes, 10);
    const buffer = parseInt(bufferMinutes, 10);
    if (Number.isNaN(travel) || travel < 5 || travel > 300) {
      Alert.alert('Check travel time', 'Travel time should be between 5 and 300 minutes.');
      return;
    }
    if (Number.isNaN(buffer) || buffer < 0 || buffer > 60) {
      Alert.alert('Check the buffer', 'Buffer should be between 0 and 60 minutes.');
      return;
    }
    updateSettings({
      homeAddress: homeAddress.trim(),
      city: city.trim(),
      travelMode,
      travelMinutes: travel,
      bufferMinutes: buffer,
      transitSystem,
    });
    Alert.alert('Saved', 'Your settings are updated.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{t('settings.title')}</Text>

        <SectionTitle>{t('settings.language')}</SectionTitle>
        <View style={styles.chipRow}>
          {LANGUAGE_OPTIONS.map((option) => (
            <Chip
              key={option.code}
              label={option.label}
              selected={language === option.code}
              onPress={() => void setLanguage(option.code)}
            />
          ))}
        </View>

        <SectionTitle>Home &amp; travel</SectionTitle>
        <Field label="Home address or area" value={homeAddress} onChangeText={setHomeAddress} />
        <Field label="City" value={city} onChangeText={setCity} />

        <Text style={styles.fieldLabel}>Travel mode</Text>
        <View style={styles.chipRow}>
          {TRAVEL_MODES.map((m) => (
            <Chip key={m.id} label={m.label} selected={travelMode === m.id} onPress={() => setTravelMode(m.id)} />
          ))}
        </View>
        <Field
          label="Usual travel time (minutes)"
          value={travelMinutes}
          onChangeText={setTravelMinutes}
          keyboardType="number-pad"
          hint="Your usual door-to-campus time. Other travel modes scale from this."
        />
        <Field
          label="Safety buffer (minutes)"
          value={bufferMinutes}
          onChangeText={setBufferMinutes}
          keyboardType="number-pad"
          hint="Extra time added on top of travel time before your class."
        />

        <Text style={styles.fieldLabel}>Transit system</Text>
        <View style={styles.chipRow}>
          {TRANSIT_SYSTEMS.map((s) => (
            <Chip key={s} label={s} selected={transitSystem === s} onPress={() => setTransitSystem(s)} />
          ))}
        </View>

        <PrimaryButton label="Save settings" onPress={handleSave} />

        <SectionTitle>Firebase</SectionTitle>
        <View style={styles.firebaseCard}>
          <Text style={styles.bodyText}>
            Status: {isFirebaseConfigured ? 'Configured' : 'Not configured'}
          </Text>
          <Text style={styles.hintText}>
            {isFirebaseConfigured
              ? 'Firebase is connected. Sign-in and cloud sync can be wired up next.'
              : 'Add your own keys in src/lib/firebase.ts to turn on sign-in and cloud saving. Until then, everything is stored on this phone only.'}
          </Text>
        </View>

        <SectionTitle>About</SectionTitle>
        <Text style={styles.hintText}>ClassRide v1.0.0 — built with React Native + Expo.</Text>
        <View style={styles.spacer} />
        <SecondaryButton label="How it works" onPress={() => navigation.navigate('HowItWorks')} />
        <View style={styles.spacer} />
        <SecondaryButton
          label="Start onboarding again"
          onPress={() =>
            Alert.alert('Start over?', 'This shows the welcome screens again. Your classes stay saved.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Yes', onPress: restartOnboarding },
            ])
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.navy, marginBottom: 8 },
  fieldLabel: { fontSize: fontSize.small, fontWeight: '700', color: colors.navy, marginBottom: 6 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  firebaseCard: {
    backgroundColor: colors.muted,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  bodyText: { fontSize: fontSize.body, color: colors.text, fontWeight: '700' },
  hintText: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 6, lineHeight: 19 },
  spacer: { height: 12 },
});
