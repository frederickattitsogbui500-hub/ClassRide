// TripMap — NATIVE implementation (iOS/Android, used in Expo Go).
//
// react-native-maps with Apple Maps on iOS needs no API key inside Expo Go
// (per the Expo SDK 58 docs). Two markers — home (Brampton area) and campus
// — joined by a straight overview line. The line is NOT the road route:
// a real road route needs the Google Directions API, which needs a key.
// The "Open in Maps" button below gives the real turn-by-turn route in the
// selected travel mode. Web uses TripMap.tsx instead (OSM embed).

import React from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { colors, fontSize, radius } from '../theme';
import { SecondaryButton } from './ui';
import { CAMPUS_ADDRESS, CAMPUS_COORDS, CAMPUS_NAME, HOME_COORDS } from '../data/timetable';
import { MAP_REGION, directionsUrl } from '../lib/maps';
import type { TravelMode } from '../data/timetable';

export default function TripMap({ mode, homeAddress }: { mode: TravelMode; homeAddress: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.mapFrame}>
        <MapView style={styles.map} initialRegion={MAP_REGION}>
          <Marker
            coordinate={HOME_COORDS}
            title="Home — Brampton, ON"
            description="Brampton area — the app only knows the city, not your street"
            pinColor={colors.green}
          />
          <Marker
            coordinate={CAMPUS_COORDS}
            title={CAMPUS_NAME}
            description={CAMPUS_ADDRESS}
            pinColor={colors.navy}
          />
          <Polyline
            coordinates={[HOME_COORDS, CAMPUS_COORDS]}
            strokeColor={colors.green}
            strokeWidth={3}
          />
        </MapView>
      </View>
      <Text style={styles.caption}>
        Straight-line overview from home to campus — not the road route. Tap below for
        turn-by-turn directions.
      </Text>
      <SecondaryButton
        label="Open in Maps — turn-by-turn directions"
        onPress={() => void Linking.openURL(directionsUrl(homeAddress, mode))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 12 },
  mapFrame: {
    height: 260,
    borderRadius: radius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  map: { flex: 1 },
  caption: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
    marginTop: 8,
    lineHeight: 19,
  },
});
