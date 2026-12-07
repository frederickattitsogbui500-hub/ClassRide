import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { colors, fontSize } from '../theme';
import { PrimaryButton, SecondaryButton } from '../components/ui';
import { useApp } from '../context/AppContext';

export default function OnboardingWelcome() {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const { startOwnTimetable } = useApp();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoText}>ClassRide</Text>
        </View>
        <Text style={styles.headline}>{t('welcome.tagline')}</Text>
        <Text style={styles.sub}>
          ClassRide connects your class timetable with transit times, so you always know
          exactly when to leave home — for high school, college, or university students,
          in any city.
        </Text>

        <View style={styles.points}>
          <Text style={styles.point}>•  Add your timetable once</Text>
          <Text style={styles.point}>•  Get a leave-by countdown every morning</Text>
          <Text style={styles.point}>•  See your trip, step by step</Text>
        </View>

        <PrimaryButton label={t('welcome.getStarted')} onPress={() => navigation.navigate('OnboardingTimetable')} />
        <SecondaryButton
          label={t('welcome.customTimetable')}
          onPress={() => {
            startOwnTimetable();
            navigation.navigate('OnboardingTimetable');
          }}
        />
        <Text style={styles.footnote}>Set-up takes about 2 minutes.</Text>
        <TouchableOpacity onPress={() => navigation.navigate('HowItWorks')}>
          <Text style={styles.howLink}>How it works →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.navy },
  container: {
    flexGrow: 1,
    backgroundColor: colors.navy,
    padding: 24,
    justifyContent: 'center',
  },
  logoBadge: {
    backgroundColor: colors.green,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
    marginBottom: 28,
  },
  logoText: {
    color: colors.white,
    fontSize: fontSize.title,
    fontWeight: '800',
  },
  headline: {
    color: colors.white,
    fontSize: fontSize.hero,
    fontWeight: '800',
    lineHeight: 40,
    marginBottom: 16,
  },
  sub: {
    color: '#CBD5E1',
    fontSize: fontSize.body,
    lineHeight: 24,
    marginBottom: 24,
  },
  points: { marginBottom: 28 },
  point: {
    color: colors.white,
    fontSize: fontSize.body,
    lineHeight: 28,
  },
  footnote: {
    color: '#94A3B8',
    fontSize: fontSize.small,
    textAlign: 'center',
    marginTop: 14,
  },
  howLink: {
    color: colors.green,
    fontSize: fontSize.small,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 10,
  },
});
