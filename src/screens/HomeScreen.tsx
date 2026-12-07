import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { colors, fontSize } from '../theme';
import { Card, SectionTitle } from '../components/ui';
import { useApp } from '../context/AppContext';
import { classesForDay, minutesToLabel } from '../data/timetable';
import {
  dayIndex,
  findNextClass,
  formatCountdown,
  greeting,
  leaveByTime,
  relativeDayLabel,
  timeLabel,
  travelMinutesForMode,
} from '../lib/time';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const { classes, settings } = useApp();
  const [now, setNow] = useState(new Date());

  // Tick every second so the countdown is live.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const next = findNextClass(classes, now);
  const todayClasses = classesForDay(classes, dayIndex(now));
  const travelMin = travelMinutesForMode(settings.travelMode, settings.travelMinutes);
  const leaveBy = next
    ? leaveByTime(next.start, settings.travelMode, settings.travelMinutes, settings.bufferMinutes)
    : null;
  const msToLeave = leaveBy ? leaveBy.getTime() - now.getTime() : 0;

  const openTrip = (classId: string) => navigation.navigate('Trip', { classId });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              {greeting(now)}, Frederick
            </Text>
            <Text style={styles.dateLine}>
              {now.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' })}
            </Text>
          </View>
          <TouchableOpacity style={styles.settingsButton} onPress={() => navigation.navigate('Settings')}>
            <Text style={styles.settingsButtonText}>Settings</Text>
          </TouchableOpacity>
        </View>

        {next && leaveBy ? (
          <Card style={styles.nextCard}>
            <Text style={styles.nextLabel}>
              {t('home.nextClass')} · {relativeDayLabel(next.start, now)}
            </Text>
            <Text style={styles.nextCourse}>{next.cls.course}</Text>
            <Text style={styles.nextMeta}>
              {timeLabel(next.start)} – {minutesToLabel(next.cls.endMin)}
              {next.cls.online ? ' · Online' : next.cls.room ? ` · Room ${next.cls.room}` : ''}
            </Text>

            <View style={styles.leaveBox}>
              <Text style={styles.leaveBy}>{t('home.leaveBy')} {timeLabel(leaveBy)}</Text>
              <Text style={styles.countdown}>
                {msToLeave > 0 ? `Leave in ${formatCountdown(msToLeave)}` : 'Leave now!'}
              </Text>
              <Text style={styles.leaveDetail}>
                {travelMin} min by {settings.travelMode} + {settings.bufferMinutes} min buffer
              </Text>
            </View>
          </Card>
        ) : (
          <Card style={styles.nextCard}>
            <Text style={styles.nextLabel}>No more classes</Text>
            <Text style={styles.nextCourse}>You are done for today</Text>
            <Text style={styles.nextMeta}>Add a class in your timetable to see it here.</Text>
          </Card>
        )}

        <SectionTitle>Transit — scheduled times</SectionTitle>
        <Card>
          <Text style={styles.bodyText}>
            {next
              ? `Next departure around ${leaveBy ? timeLabel(leaveBy) : ''} from ${settings.homeAddress} — ${t('home.scheduledNote')}.`
              : 'No trip planned right now.'}
          </Text>
          <Text style={styles.hintText}>
            Live departures and delay alerts are coming in v2 (GTFS-Realtime). For now,
            ClassRide uses scheduled times.
          </Text>
        </Card>

        <SectionTitle>Transit card</SectionTitle>
        <TouchableOpacity onPress={() => navigation.navigate('Wallet')}>
          <Card>
            <Text style={styles.bodyText}>
              {t('home.prestoBalance')}:{' '}
              <Text style={styles.bold}>
                {settings.prestoBalance ? `$${settings.prestoBalance}` : 'not set yet'}
              </Text>
            </Text>
            <Text style={styles.hintText}>Tap to update your balance manually.</Text>
          </Card>
        </TouchableOpacity>

        <SectionTitle>{t('home.todaysClasses')}</SectionTitle>
        {todayClasses.length === 0 ? (
          <Card>
            <Text style={styles.bodyText}>No classes today. Enjoy the day off.</Text>
          </Card>
        ) : (
          todayClasses.map((c) => (
            <TouchableOpacity key={c.id} onPress={() => openTrip(c.id)}>
              <Card style={styles.classRow}>
                <View style={styles.classInfo}>
                  <Text style={styles.className}>{c.course}</Text>
                  <Text style={styles.classMeta}>
                    {minutesToLabel(c.startMin)} – {minutesToLabel(c.endMin)}
                    {c.online ? ' · Online' : c.room ? ` · Room ${c.room}` : ''}
                  </Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </Card>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  greeting: { fontSize: fontSize.title, fontWeight: '800', color: colors.navy },
  dateLine: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 4 },
  settingsButton: {
    backgroundColor: colors.muted,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  settingsButtonText: { fontSize: fontSize.small, fontWeight: '700', color: colors.navy },
  nextCard: { backgroundColor: colors.navy, borderColor: colors.navy },
  nextLabel: { fontSize: fontSize.small, fontWeight: '700', color: colors.green },
  nextCourse: { fontSize: fontSize.title, fontWeight: '800', color: colors.white, marginTop: 6 },
  nextMeta: { fontSize: fontSize.body, color: '#CBD5E1', marginTop: 4 },
  leaveBox: {
    backgroundColor: colors.navySoft,
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
  },
  leaveBy: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.white },
  countdown: { fontSize: fontSize.hero, fontWeight: '800', color: colors.green, marginTop: 4 },
  leaveDetail: { fontSize: fontSize.small, color: '#CBD5E1', marginTop: 6 },
  bodyText: { fontSize: fontSize.body, color: colors.text, lineHeight: 23 },
  bold: { fontWeight: '800' },
  hintText: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 8, lineHeight: 19 },
  classRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  classInfo: { flex: 1 },
  className: { fontSize: fontSize.body, fontWeight: '700', color: colors.text },
  classMeta: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 2 },
  chevron: { fontSize: 26, color: colors.textSecondary, marginLeft: 12 },
});
