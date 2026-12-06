import React, { useRef, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, fontSize } from '../theme';
import { Card, Chip } from '../components/ui';
import { useApp } from '../context/AppContext';
import { DAY_NAMES, DAY_SHORT, classesForDay, minutesToLabel } from '../data/timetable';

const WEEKDAYS = [0, 1, 2, 3, 4]; // Monday–Friday

export default function TimetableScreen() {
  const navigation = useNavigation<any>();
  const { classes } = useApp();
  const today = (new Date().getDay() + 6) % 7;
  const [day, setDay] = useState(today <= 4 ? today : 0);
  const scrollRef = useRef<any>(null);
  const [pageWidth, setPageWidth] = useState(0);

  const goToDay = (d: number) => {
    setDay(d);
    scrollRef.current?.scrollTo({ x: WEEKDAYS.indexOf(d) * pageWidth, animated: true });
  };

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (pageWidth === 0) return;
    const index = Math.round(e.nativeEvent.contentOffset.x / pageWidth);
    const d = WEEKDAYS[Math.max(0, Math.min(WEEKDAYS.length - 1, index))];
    if (d !== undefined) setDay(d);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Timetable</Text>
        <Text style={styles.sub}>Swipe between days. Tap a class to see its trip.</Text>
        <View style={styles.chipRow}>
          {WEEKDAYS.map((d) => (
            <Chip key={d} label={DAY_SHORT[d]} selected={day === d} onPress={() => goToDay(d)} />
          ))}
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        onLayout={(e) => setPageWidth(e.nativeEvent.layout.width)}
      >
        {WEEKDAYS.map((d) => {
          const dayClasses = classesForDay(classes, d);
          return (
            <ScrollView key={d} style={{ width: pageWidth || 1 }} contentContainerStyle={styles.page}>
              <Text style={styles.dayTitle}>{DAY_NAMES[d]}</Text>
              {dayClasses.length === 0 ? (
                <Card>
                  <Text style={styles.bodyText}>No classes on {DAY_NAMES[d]}.</Text>
                </Card>
              ) : (
                dayClasses.map((c) => (
                  <TouchableOpacity
                    key={c.id}
                    onPress={() => navigation.navigate('Trip', { classId: c.id })}
                  >
                    <Card style={styles.classRow}>
                      <View style={styles.timeBox}>
                        <Text style={styles.timeText}>{minutesToLabel(c.startMin)}</Text>
                        <Text style={styles.timeEnd}>{minutesToLabel(c.endMin)}</Text>
                      </View>
                      <View style={styles.classInfo}>
                        <Text style={styles.className}>{c.course}</Text>
                        <Text style={styles.classMeta}>
                          {c.online ? 'Online' : c.room ? `Room ${c.room}` : 'Room not listed'}
                        </Text>
                      </View>
                      <Text style={styles.chevron}>›</Text>
                    </Card>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 20, paddingTop: 16 },
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.navy },
  sub: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 4, marginBottom: 12 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  page: { paddingHorizontal: 20, paddingBottom: 40 },
  dayTitle: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.navy, marginBottom: 12 },
  bodyText: { fontSize: fontSize.body, color: colors.text, lineHeight: 23 },
  classRow: { flexDirection: 'row', alignItems: 'center' },
  timeBox: { width: 76 },
  timeText: { fontSize: fontSize.body, fontWeight: '800', color: colors.navy },
  timeEnd: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 2 },
  classInfo: { flex: 1 },
  className: { fontSize: fontSize.body, fontWeight: '700', color: colors.text },
  classMeta: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 2 },
  chevron: { fontSize: 26, color: colors.textSecondary, marginLeft: 12 },
});
