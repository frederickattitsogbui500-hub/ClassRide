// Map helpers for the Trip screen.
//
// No API key exists for any map service, so the map is built from keyless
// pieces only:
// - Native (iPhone): react-native-maps with Apple Maps, which needs no key
//   in Expo Go. Two markers (home, campus) plus a straight overview line.
//   The line is NOT the road route — a real road route needs the Google
//   Directions API, which needs a key.
// - Web demo: an OpenStreetMap export embed in a plain <iframe>. It is
//   frameable and keyless, but it supports one marker only (the campus)
//   and no route line, so it shows the area rather than the route.
// - Both: an "Open in Maps" link to Google Maps directions, which DOES
//   follow the selected travel mode and gives turn-by-turn directions.

import {
  CAMPUS_ADDRESS,
  CAMPUS_COORDS,
  HOME_COORDS,
  type TravelMode,
} from '../data/timetable';

export type MapsTravelMode = 'transit' | 'walking' | 'bicycling' | 'driving';

/** Google Maps travel mode for the selected ClassRide mode. */
export function travelModeParam(mode: TravelMode): MapsTravelMode {
  switch (mode) {
    case 'walking':
      return 'walking';
    case 'cycling':
      return 'bicycling';
    case 'driving':
      return 'driving';
    default:
      // bus, train, subway all ride transit
      return 'transit';
  }
}

/** Keyless Google Maps directions link (Maps URLs API, no key needed). */
export function directionsUrl(homeAddress: string, mode: TravelMode): string {
  return (
    'https://www.google.com/maps/dir/?api=1' +
    `&origin=${encodeURIComponent(homeAddress)}` +
    `&destination=${encodeURIComponent(CAMPUS_ADDRESS)}` +
    `&travelmode=${travelModeParam(mode)}`
  );
}

/** OpenStreetMap export embed covering Brampton -> Progress Campus. */
export function osmEmbedUrl(): string {
  // bbox = minLon,minLat,maxLon,maxLat; marker is the campus (one marker only).
  const bbox = '-79.86,43.63,-79.14,43.83';
  return (
    'https://www.openstreetmap.org/export/embed.html' +
    `?bbox=${bbox}&layer=mapnik&marker=${CAMPUS_COORDS.latitude},${CAMPUS_COORDS.longitude}`
  );
}

/** Native map region: midpoint of home and campus, wide enough to show both. */
export const MAP_REGION = {
  latitude: (HOME_COORDS.latitude + CAMPUS_COORDS.latitude) / 2,
  longitude: (HOME_COORDS.longitude + CAMPUS_COORDS.longitude) / 2,
  latitudeDelta: 0.28,
  longitudeDelta: 0.72,
};
