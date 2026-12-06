import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize } from '../theme';
import { Chip, Field, PrimaryButton, SectionTitle } from '../components/ui';
import { useApp } from '../context/AppContext';
import { TRANSIT_SYSTEMS, TRAVEL_MODES, type TravelMode } from '../data/timetable';

export default function OnboardingHomeTravel() {
  const { settings, updateSettings, completeOnboarding } = useApp();

  const [homeAddress, setHomeAddress] = useState(settings.homeAddress);
  const [city, setCity] = useState(settings.city);
  const [travelMode, setTravelMode] = useState<TravelMode>(settings.travelMode);
  const [travelMinutes, setTravelMinutes] = useState(String(settings.travelMinutes));
  const [transitSystem, setTransitSystem] = useState(settings.transitSystem);
  const [prestoBalance, setPrestoBalance] = useState(settings.prestoBalance);

  const handleDone = () => {
    const minutes = parseInt(travelMinutes, 10);
    if (Number.isNaN(minutes) || minutes < 5 || minutes > 300) {
      Alert.alert('Check travel time', 'Travel time should be between 5 and 300 minutes.');
      return;
    }
    updateSettings({
      homeAddress: homeAddress.trim() || 'Brampton, ON',
      city: city.trim() || 'Toronto',
      travelMode,
      travelMinutes: minutes,
      transitSystem,
      prestoBalance: prestoBalance.trim(),
      prestoUpdatedAt: prestoBalance.trim() ? new Date().toISOString() : null,
    });
    completeOnboarding();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.step}>Step 3 of 3</Text>
        <Text style={styles.title}>Set home &amp; travel</Text>
        <Text style={styles.sub}>
          Tell ClassRide where you start and how you travel. That is all it needs to
          work out when you should leave.
        </Text>

        <SectionTitle>Home</SectionTitle>
        <Field
          label="Home address or area"
          placeholder="e.g. Brampton, ON"
          value={homeAddress}
          onChangeText={setHomeAddress}
          hint="A full map pin is coming in v2 — for now, your home area is enough."
        />
        <Field label="City" placeholder="e.g. Toronto" value={city} onChangeText={setCity} />

        <SectionTitle>How you travel</SectionTitle>
        <View style={styles.chipRow}>
          {TRAVEL_MODES.map((m) => (
            <Chip key={m.id} label={m.label} selected={travelMode === m.id} onPress={() => setTravelMode(m.id)} />
          ))}
        </View>
        <Field
          label="Usual travel time (minutes)"
          placeholder="85"
          value={travelMinutes}
          onChangeText={setTravelMinutes}
          keyboardType="number-pad"
          hint="Your usual door-to-campus time by transit. You can change it later in Settings."
        />

        <SectionTitle>Transit system</SectionTitle>
        <View style={styles.chipRow}>
          {TRANSIT_SYSTEMS.map((s) => (
            <Chip key={s} label={s} selected={transitSystem === s} onPress={() => setTransitSystem(s)} />
          ))}
        </View>

        <SectionTitle>Transit card (optional)</SectionTitle>
        <Field
          label="PRESTO balance ($)"
          placeholder="e.g. 20.00"
          value={prestoBalance}
          onChangeText={setPrestoBalance}
          keyboardType="decimal-pad"
          hint="Optional — skip if you don't have one. PRESTO has no public way to read your balance automatically, so you type it in yourself."
        />

        <PrimaryButton label="Done — show my day" onPress={handleDone} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: 20, paddingBottom: 40 },
  step: { fontSize: fontSize.small, fontWeight: '700', color: colors.greenDark, marginBottom: 6 },
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.navy, marginBottom: 8 },
  sub: { fontSize: fontSize.body, color: colors.textSecondary, lineHeight: 23, marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
});
