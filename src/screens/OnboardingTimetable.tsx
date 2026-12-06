import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, fontSize } from '../theme';
import { Card, Chip, Field, PrimaryButton, SecondaryButton, SectionTitle } from '../components/ui';
import { useApp } from '../context/AppContext';
import {
  DAY_SHORT,
  SCHOOL_SUGGESTIONS,
  classesForDay,
  minutesToLabel,
  parseTimeInput,
  type ClassItem,
} from '../data/timetable';

export default function OnboardingTimetable() {
  const navigation = useNavigation<any>();
  const { classes, settings, updateSettings, addClass, removeClass } = useApp();

  const [schoolQuery, setSchoolQuery] = useState(settings.school);
  const [customSchool, setCustomSchool] = useState('');
  const [showCustomSchool, setShowCustomSchool] = useState(false);

  const [course, setCourse] = useState('');
  const [day, setDay] = useState(0);
  const [startText, setStartText] = useState('');
  const [endText, setEndText] = useState('');
  const [room, setRoom] = useState('');
  const [online, setOnline] = useState(false);

  const suggestions = SCHOOL_SUGGESTIONS.filter((s) =>
    s.toLowerCase().includes(schoolQuery.trim().toLowerCase()),
  );

  const chosenSchool = showCustomSchool ? customSchool.trim() : settings.school;

  const handleAddClass = () => {
    if (!course.trim()) {
      Alert.alert('Course name needed', 'Type the course name first, e.g. Programming 2.');
      return;
    }
    const startMin = parseTimeInput(startText);
    const endMin = parseTimeInput(endText);
    if (startMin === null || endMin === null) {
      Alert.alert('Check the times', 'Use 24-hour times like 10:30 and 12:30.');
      return;
    }
    if (endMin <= startMin) {
      Alert.alert('Check the times', 'The end time has to be after the start time.');
      return;
    }
    const cls: ClassItem = {
      id: `custom-${Date.now()}`,
      course: course.trim(),
      day,
      startMin,
      endMin,
      room: online ? '' : room.trim(),
      online,
    };
    addClass(cls);
    setCourse('');
    setStartText('');
    setEndText('');
    setRoom('');
    setOnline(false);
  };

  const handleContinue = () => {
    if (!chosenSchool) {
      Alert.alert('Pick your school', 'Choose a school from the list or type your own.');
      return;
    }
    updateSettings({ school: chosenSchool });
    navigation.navigate('OnboardingHomeTravel');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.step}>Step 2 of 3</Text>
        <Text style={styles.title}>Add your school &amp; timetable</Text>
        <Text style={styles.sub}>
          {classes.length === 0
            ? 'Start with a blank timetable — add your own classes below with the course, day, times, and room. It takes about a minute.'
            : 'Your timetable is already filled in with your real classes. Add, remove, or change anything — it takes about a minute.'}
        </Text>

        <SectionTitle>Your school</SectionTitle>
        <Field
          label="Search for your school"
          placeholder="e.g. Centennial College"
          value={schoolQuery}
          onChangeText={(t) => {
            setSchoolQuery(t);
            setShowCustomSchool(false);
          }}
        />
        <View style={styles.chipRow}>
          {suggestions.map((s) => (
            <Chip
              key={s}
              label={s}
              selected={settings.school === s && !showCustomSchool}
              onPress={() => {
                updateSettings({ school: s });
                setSchoolQuery(s);
                setShowCustomSchool(false);
              }}
            />
          ))}
          <Chip
            label="My school isn't listed"
            selected={showCustomSchool}
            onPress={() => setShowCustomSchool(true)}
          />
        </View>
        {showCustomSchool ? (
          <Field
            label="Your school's name"
            placeholder="Type your school name"
            value={customSchool}
            onChangeText={setCustomSchool}
          />
        ) : null}

        <SectionTitle>Your classes</SectionTitle>
        {[0, 1, 2, 3, 4].map((d) => {
          const dayClasses = classesForDay(classes, d);
          if (dayClasses.length === 0) return null;
          return (
            <View key={d} style={styles.dayBlock}>
              <Text style={styles.dayLabel}>{DAY_SHORT[d]}</Text>
              {dayClasses.map((c) => (
                <Card key={c.id} style={styles.classRow}>
                  <View style={styles.classInfo}>
                    <Text style={styles.className}>{c.course}</Text>
                    <Text style={styles.classMeta}>
                      {minutesToLabel(c.startMin)} – {minutesToLabel(c.endMin)}
                      {c.online ? ' · Online' : c.room ? ` · Room ${c.room}` : ''}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => removeClass(c.id)}>
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </Card>
              ))}
            </View>
          );
        })}

        <SectionTitle>Add a class</SectionTitle>
        <Card>
          <Field label="Course name" placeholder="e.g. Programming 2" value={course} onChangeText={setCourse} />
          <Text style={styles.fieldLabel}>Day</Text>
          <View style={styles.chipRow}>
            {[0, 1, 2, 3, 4].map((d) => (
              <Chip key={d} label={DAY_SHORT[d]} selected={day === d} onPress={() => setDay(d)} />
            ))}
          </View>
          <View style={styles.timeRow}>
            <View style={styles.timeField}>
              <Field label="Start time" placeholder="10:30" value={startText} onChangeText={setStartText} />
            </View>
            <View style={styles.timeField}>
              <Field label="End time" placeholder="12:30" value={endText} onChangeText={setEndText} />
            </View>
          </View>
          <View style={styles.chipRow}>
            <Chip label="In person" selected={!online} onPress={() => setOnline(false)} />
            <Chip label="Online" selected={online} onPress={() => setOnline(true)} />
          </View>
          {!online ? (
            <Field label="Room (optional)" placeholder="e.g. A1-04" value={room} onChangeText={setRoom} />
          ) : null}
          <SecondaryButton label="Add this class" onPress={handleAddClass} />
          <View style={styles.v2Row}>
            <SecondaryButton
              label="Snap a photo of my timetable (v2)"
              onPress={() => Alert.alert('Coming in v2', 'Photo import of your timetable is planned for version 2.')}
            />
            <SecondaryButton
              label="Import from calendar (v2)"
              onPress={() => Alert.alert('Coming in v2', 'Calendar import is planned for version 2.')}
            />
          </View>
        </Card>

        <PrimaryButton label="Continue" onPress={handleContinue} />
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
  dayBlock: { marginBottom: 4 },
  dayLabel: { fontSize: fontSize.small, fontWeight: '700', color: colors.navy, marginBottom: 6 },
  classRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  classInfo: { flex: 1 },
  className: { fontSize: fontSize.body, fontWeight: '700', color: colors.text },
  classMeta: { fontSize: fontSize.small, color: colors.textSecondary, marginTop: 2 },
  removeText: { color: colors.danger, fontWeight: '700', fontSize: fontSize.small, marginLeft: 12 },
  fieldLabel: { fontSize: fontSize.small, fontWeight: '700', color: colors.navy, marginBottom: 6 },
  timeRow: { flexDirection: 'row', gap: 12 },
  timeField: { flex: 1 },
  v2Row: { marginTop: 4 },
});
