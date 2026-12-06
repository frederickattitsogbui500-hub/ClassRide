import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';
import { colors, fontSize } from '../theme';
import { Card, Field, PrimaryButton, SectionTitle } from '../components/ui';
import { useApp } from '../context/AppContext';

export default function WalletScreen() {
  const { settings, updateSettings } = useApp();
  const [balance, setBalance] = useState(settings.prestoBalance);

  const handleSave = () => {
    const trimmed = balance.trim();
    if (trimmed !== '' && Number.isNaN(Number(trimmed))) {
      Alert.alert('Check the balance', 'Enter a number, e.g. 20.00.');
      return;
    }
    updateSettings({
      prestoBalance: trimmed,
      prestoUpdatedAt: trimmed ? new Date().toISOString() : null,
    });
    Alert.alert('Saved', 'Your PRESTO balance is updated.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Wallet</Text>
        <Text style={styles.sub}>Your transit card balance, kept up to date by you.</Text>

        <SectionTitle>PRESTO balance</SectionTitle>
        <Card style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Current balance</Text>
          <Text style={styles.balanceValue}>
            {settings.prestoBalance ? `$${settings.prestoBalance}` : '—'}
          </Text>
          {settings.prestoUpdatedAt ? (
            <Text style={styles.balanceMeta}>
              Last updated{' '}
              {new Date(settings.prestoUpdatedAt).toLocaleDateString('en-CA', {
                month: 'short',
                day: 'numeric',
              })}
            </Text>
          ) : null}
        </Card>

        <Field
          label="Update balance ($)"
          placeholder="e.g. 20.00"
          value={balance}
          onChangeText={setBalance}
          keyboardType="decimal-pad"
        />
        <PrimaryButton label="Save balance" onPress={handleSave} />

        <Card style={styles.noteCard}>
          <Text style={styles.bodyText}>Why do I type this in myself?</Text>
          <Text style={styles.hintText}>
            PRESTO has no public way for an app to read your balance automatically, so
            ClassRide cannot fetch it for you. Type it in after you top up and it stays
            on your home screen. If PRESTO ever opens up a way to read it, a live
            balance is a v2 idea.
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
  sub: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 4, marginBottom: 16 },
  balanceCard: { backgroundColor: colors.navy, borderColor: colors.navy, alignItems: 'center' },
  balanceLabel: { fontSize: fontSize.small, fontWeight: '700', color: colors.green },
  balanceValue: { fontSize: 44, fontWeight: '800', color: colors.white, marginTop: 6 },
  balanceMeta: { fontSize: fontSize.small, color: '#CBD5E1', marginTop: 6 },
  noteCard: { marginTop: 16, backgroundColor: colors.muted },
  bodyText: { fontSize: fontSize.body, color: colors.text, fontWeight: '700' },
  hintText: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 8, lineHeight: 19 },
});
