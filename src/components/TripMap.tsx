// TripMap — WEB implementation (used on the GitHub Pages demo).
//
// Native uses TripMap.native.tsx (react-native-maps) instead; Metro picks
// the platform file automatically, and TypeScript resolves this file.
// On web, react-native-maps needs a Google Maps JavaScript API key, which
// does not exist — so the web map is an OpenStreetMap export embed in a
// plain HTML <iframe>. It is keyless and frameable, shows the Brampton ->
// campus area with a pin on the campus, but it supports one marker only
// and no route line. The "Open in Maps" button below it gives the real
// turn-by-turn route in the selected travel mode.
//
// NOTE: this used to be a react-native-webview <WebView>, but webview
// dropped web support in v13+, so on web it rendered only the error
// "React Native WebView does not support this platform." and an empty
// frame. A plain <iframe> is what actually renders on web.

import React from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, radius } from '../theme';
import { SecondaryButton } from './ui';
import { directionsUrl, osmEmbedUrl } from '../lib/maps';
import type { TravelMode } from '../data/timetable';

export default function TripMap({ mode, homeAddress }: { mode: TravelMode; homeAddress: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.mapFrame}>
        <iframe
          src={osmEmbedUrl()}
          title="Map of the Brampton area to Progress Campus"
          style={{ border: 0, width: '100%', height: '100%', display: 'block' }}
        />
      </View>
      <Text style={styles.caption}>
        Map of the Brampton area to Progress Campus, with a pin on the campus. It shows the
        area, not the road route — tap below for turn-by-turn directions.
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
  caption: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
    marginTop: 8,
    lineHeight: 19,
  },
});
