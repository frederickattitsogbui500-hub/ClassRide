import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';
import { colors, fontSize } from '../theme';
import { Card, PrimaryButton, SectionTitle } from '../components/ui';
import { useApp } from '../context/AppContext';
import { timeLabel } from '../lib/time';

export default function AlertsScreen() {
  const { settings } = useApp();
  const [showFaster, setShowFaster] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Alerts</Text>
        <Text style={styles.sub}>
          Delay alerts for your trips. Live alerts are coming in v2 — here is an example
          of how one will look.
        </Text>

        <SectionTitle>Example alert</SectionTitle>
        <Card style={styles.alertCard}>
          <Text style={styles.alertTag}>EXAMPLE · NOT LIVE YET</Text>
          <Text style={styles.alertTitle}>Your bus is running late</Text>
          <Text style={styles.bodyText}>
            The 9:20 AM bus from {settings.homeAddress} is running 12 minutes late. If you
            leave at your usual time you would arrive after class starts.
          </Text>
          {!showFaster ? (
            <PrimaryButton label="Show faster route" onPress={() => setShowFaster(true)} />
          ) : (
            <Card style={styles.fasterCard}>
              <Text style={styles.fasterTitle}>Faster route</Text>
              <Text style={styles.bodyText}>
                Take the 116 bus instead and leave by{' '}
                {timeLabel(new Date(Date.now() + 10 * 60 * 1000))} — it arrives about 10
                minutes earlier than the delayed bus.
              </Text>
            </Card>
          )}
        </Card>

        <Card>
          <Text style={styles.bodyText}>No other alerts right now.</Text>
          <Text style={styles.hintText}>
            In v2, ClassRide checks live transit data (GTFS-Realtime) and warns you when
            your bus or train is delayed — with a faster alternative when one exists.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.navy },
  sub: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 4, marginBottom: 16, lineHeight: 19 },
  alertCard: { backgroundColor: colors.amberSoft, borderColor: '#FDE68A' },
  alertTag: { fontSize: fontSize.caption, fontWeight: '800', color: colors.amber, marginBottom: 6 },
  alertTitle: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.navy, marginBottom: 8 },
  bodyText: { fontSize: fontSize.body, color: colors.text, lineHeight: 23 },
  fasterCard: { backgroundColor: colors.greenSoft, borderColor: '#BBF7D0', marginTop: 12, marginBottom: 0 },
  fasterTitle: { fontSize: fontSize.body, fontWeight: '800', color: colors.greenDark, marginBottom: 6 },
  hintText: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 8, lineHeight: 19 },
});
