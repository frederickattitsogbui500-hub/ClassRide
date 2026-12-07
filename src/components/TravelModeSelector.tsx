import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors, fontSize } from '../theme';
import { Chip } from './ui';
import { TRAVEL_MODES, type TravelMode } from '../data/timetable';

/**
 * Travel-mode picker for Settings. Labels are translated (modes.*) and the
 * choice is held by the parent (Settings keeps it in local state until Save),
 * so this component never keeps its own copy of the mode.
 */
export function TravelModeSelector({
  selectedMode,
  onSelectMode,
}: {
  selectedMode: TravelMode;
  onSelectMode: (mode: TravelMode) => void;
}) {
  const { t } = useTranslation();

  return (
    <View>
      <Text style={styles.label}>{t('settings.travelMode')}</Text>
      <View style={styles.chipRow}>
        {TRAVEL_MODES.map((m) => (
          <Chip
            key={m.id}
            label={t(`modes.${m.id}`)}
            selected={selectedMode === m.id}
            onPress={() => onSelectMode(m.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: fontSize.small, fontWeight: '700', color: colors.navy, marginBottom: 6 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
});
