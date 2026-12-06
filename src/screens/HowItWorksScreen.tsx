import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, fontSize } from '../theme';
import { Card, PrimaryButton } from '../components/ui';

const SECTIONS: { title: string; body: string }[] = [
  {
    title: '1 · Set up once',
    body: 'Three quick screens: welcome, then your school and timetable (your real classes are already filled in), then home and travel — home area, travel mode, travel time, transit system, and your PRESTO balance if you want it. Trying the demo? Tap "Use your own timetable" on the welcome screen to start with a blank timetable and enter your own classes.',
  },
  {
    title: '2 · Home — the leave-by countdown',
    body: 'The big card shows your next class and a live countdown that ticks every second. Leave by = class start − travel time − 10-minute buffer. The default is 85 minutes (Brampton → Progress Campus) plus a 10-minute buffer — change both in Settings.',
  },
  {
    title: '3 · Timetable',
    body: 'Your week at a glance. Swipe between days, tap a class to see its trip.',
  },
  {
    title: '4 · Trip planner',
    body: 'Your route from home to campus, step by step, with times. Switch travel mode (bus, train, subway, walking, cycling, driving) to see the times change. Online classes need no trip.',
  },
  {
    title: '5 · Alerts',
    body: "One example delay alert for now — tap 'Show faster route' to see the alternative. Live alerts are coming in v2.",
  },
  {
    title: '6 · Wallet',
    body: 'Your PRESTO balance, typed in by you. There is no public way to read it automatically, so v1 keeps it manual.',
  },
  {
    title: '7 · Settings',
    body: 'Change home, travel mode, travel time, buffer, and transit system. Open it from the Settings button on Home.',
  },
  {
    title: 'Try it yourself',
    body: "On a Monday morning before the 10:30 AM class, the countdown should say leave by 8:55. Try switching travel modes in the trip planner, tap 'Show faster route' in Alerts, and change the buffer in Settings.",
  },
];

export default function HowItWorksScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>How it works</Text>
        <Text style={styles.sub}>
          ClassRide tells you exactly when to leave home so you never miss class. Here is the
          whole app, screen by screen.
        </Text>
        {SECTIONS.map((s) => (
          <Card key={s.title}>
            <Text style={styles.cardTitle}>{s.title}</Text>
            <Text style={styles.bodyText}>{s.body}</Text>
          </Card>
        ))}
        <PrimaryButton label="Got it" onPress={() => navigation.goBack()} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.navy, marginBottom: 4 },
  sub: { fontSize: fontSize.small, color: colors.textSecondary, marginBottom: 16, lineHeight: 19 },
  cardTitle: { fontSize: fontSize.body, fontWeight: '800', color: colors.navy, marginBottom: 6 },
  bodyText: { fontSize: fontSize.body, color: colors.text, lineHeight: 23 },
});
