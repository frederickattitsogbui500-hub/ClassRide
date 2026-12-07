import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { colors, fontSize } from '../theme';
import { Card, Chip, SectionTitle } from '../components/ui';
import TripMap from '../components/TripMap';
import { useApp } from '../context/AppContext';
import {
  CAMPUS_ADDRESS,
  CAMPUS_NAME,
  TRAVEL_MODES,
  WALK_MINUTES_FROM_STOP,
  minutesToLabel,
  type TravelMode,
} from '../data/timetable';
import { findNextClass, leaveByTime, timeLabel, travelMinutesForMode } from '../lib/time';

export default function TripScreen() {
  const route = useRoute<any>();
  const { classes, settings } = useApp();
  const [mode, setMode] = useState<TravelMode>(settings.travelMode);

  const requestedId: string | undefined = route.params?.classId;
  const next = findNextClass(classes, new Date());
  const selected =
    classes.find((c) => c.id === requestedId) ?? next?.cls ?? classes[0] ?? null;

  const now = new Date();
  const start = selected ? findNextClass([selected], now)?.start ?? null : null;

  const travelMin = travelMinutesForMode(mode, settings.travelMinutes);
  const leaveBy = start ? leaveByTime(start, mode, settings.travelMinutes, settings.bufferMinutes) : null;
  const arriveNearCampus = start ? new Date(start.getTime() - WALK_MINUTES_FROM_STOP * 60 * 1000) : null;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Trip planner</Text>
        <Text style={styles.sub}>
          {settings.homeAddress} → {CAMPUS_NAME}
        </Text>

        {selected && start && leaveBy && arriveNearCampus ? (
          <>
            <Card style={styles.classCard}>
              <Text style={styles.className}>{selected.course}</Text>
              <Text style={styles.classMeta}>
                {timeLabel(start)} – {minutesToLabel(selected.endMin)}
                {selected.online ? ' · Online' : selected.room ? ` · Room ${selected.room}` : ''}
              </Text>
              {selected.online ? (
                <Text style={styles.onlineNote}>
                  This class is online — no trip needed. Join from eConestoga.
                </Text>
              ) : null}
            </Card>

            {/* Map: shown for in-person classes only — online classes need no trip. */}
            {selected.online ? null : <TripMap mode={mode} homeAddress={settings.homeAddress} />}

            <SectionTitle>How are you travelling?</SectionTitle>
            <View style={styles.chipRow}>
              {TRAVEL_MODES.map((m) => (
                <Chip key={m.id} label={m.label} selected={mode === m.id} onPress={() => setMode(m.id)} />
              ))}
            </View>

            <SectionTitle>Your trip — scheduled times</SectionTitle>
            <Card>
              <TripStep
                time={timeLabel(leaveBy)}
                title="Leave home"
                detail={`${settings.homeAddress} · ${travelMin} min by ${mode}`}
              />
              <TripStep
                time={timeLabel(new Date(leaveBy.getTime() + 5 * 60 * 1000))}
                title={`${mode === 'walking' ? 'Walk' : mode === 'driving' ? 'Drive' : 'Ride'} to campus`}
                detail={`Scheduled ${mode} time — about ${travelMin} min`}
              />
              <TripStep
                time={timeLabel(arriveNearCampus)}
                title="Arrive near campus"
                detail={CAMPUS_ADDRESS}
              />
              <TripStep
                time={timeLabel(start)}
                title={selected.room ? `Walk ${WALK_MINUTES_FROM_STOP} min to Room ${selected.room}` : `Walk ${WALK_MINUTES_FROM_STOP} min to class`}
                detail="You arrive with your buffer to spare."
                last
              />
            </Card>
            <Text style={styles.hintText}>
              These are scheduled times, not live departures. Live transit data (GTFS-Realtime)
              is coming in v2 — if live data ever fails, ClassRide falls back to the schedule
              and tells you.
            </Text>
          </>
        ) : (
          <Card>
            <Text style={styles.bodyText}>No class selected. Pick one from your timetable.</Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function TripStep({
  time,
  title,
  detail,
  last,
}: {
  time: string;
  title: string;
  detail: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.step, last ? undefined : styles.stepBorder]}>
      <Text style={styles.stepTime}>{time}</Text>
      <View style={styles.stepInfo}>
        <Text style={styles.stepTitle}>{title}</Text>
        <Text style={styles.stepDetail}>{detail}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.navy },
  sub: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 4, marginBottom: 16 },
  classCard: { backgroundColor: colors.navy, borderColor: colors.navy },
  className: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.white },
  classMeta: { fontSize: fontSize.body, color: '#CBD5E1', marginTop: 4 },
  onlineNote: { fontSize: fontSize.small, color: colors.green, marginTop: 8, fontWeight: '700' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
  bodyText: { fontSize: fontSize.body, color: colors.text, lineHeight: 23 },
  hintText: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 8, lineHeight: 19 },
  step: { flexDirection: 'row', paddingVertical: 12 },
  stepBorder: { borderBottomWidth: 1, borderBottomColor: colors.cardBorder },
  stepTime: { width: 84, fontSize: fontSize.body, fontWeight: '800', color: colors.navy },
  stepInfo: { flex: 1 },
  stepTitle: { fontSize: fontSize.body, fontWeight: '700', color: colors.text },
  stepDetail: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 2, lineHeight: 18 },
});
