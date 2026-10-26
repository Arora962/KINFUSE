import React, { useMemo, useRef } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { RoadSenseEvent } from '../types';

interface Props {
  events: RoadSenseEvent[];
  loading: boolean;
}

const DEFAULT_LAT = 12.9716;
const DEFAULT_LON = 77.5946;

const markerColor = (s: number): string => {
  if (s <= 2) return '#00CC66';
  if (s === 3) return '#FFA500';
  return '#FF3333';
};

const timeAgo = (ts: number): string => {
  const s = Math.floor(Date.now() / 1000) - ts;
  if (s < 60) return 'just now';
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  return `${Math.floor(m / 60)}h ago`;
};

const buildHtml = (
  markers: { lat: number; lon: number; color: string; severity: number; label: string; ago: string }[],
  center: { lat: number; lon: number },
): string => `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map { height: 100%; margin: 0; padding: 0; background: #0D1117; }
    .rs-pin {
      width: 28px; height: 28px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-weight: 700; font-size: 12px;
      border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,0.5);
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    const map = L.map('map', { zoomControl: true }).setView([${center.lat}, ${center.lon}], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const markers = ${JSON.stringify(markers)};
    markers.forEach(m => {
      const icon = L.divIcon({
        className: '',
        html: '<div class="rs-pin" style="background:' + m.color + '">' + m.severity + '</div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });
      L.marker([m.lat, m.lon], { icon })
        .addTo(map)
        .bindPopup('<b>Severity: ' + m.severity + '/5</b><br/>' + m.label + '<br/>' + m.ago);
    });
  </script>
</body>
</html>
`;

const MapScreen: React.FC<Props> = ({ events, loading }) => {
  const webviewRef = useRef<WebView>(null);

  const located = events.filter((e) => e.location);
  const sorted = [...located].sort((a, b) => b.timestamp - a.timestamp);
  const latest = sorted[0]?.location;

  const center = latest
    ? { lat: latest.lat, lon: latest.lon }
    : { lat: DEFAULT_LAT, lon: DEFAULT_LON };

  const html = useMemo(
    () =>
      buildHtml(
        located.map((e) => ({
          lat: e.location!.lat,
          lon: e.location!.lon,
          color: markerColor(e.severity),
          severity: e.severity,
          label: e.object_class === 'none' ? 'Unknown' : e.object_class,
          ago: timeAgo(e.timestamp),
        })),
        center,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [events],
  );

  return (
    <View style={styles.container}>
      <WebView
        ref={webviewRef}
        originWhitelist={['*']}
        source={{ html }}
        style={styles.map}
        javaScriptEnabled
        domStorageEnabled
      />

      {loading && located.length === 0 && (
        <View style={styles.overlay}>
          <ActivityIndicator color="#238636" size="large" />
          <Text style={styles.overlayText}>Loading events…</Text>
        </View>
      )}

      {!loading && located.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No GPS events yet</Text>
          <Text style={styles.emptySub}>
            Tap "Simulate Near Miss" to create one
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1, backgroundColor: '#0D1117' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(13,17,23,0.8)',
  },
  overlayText: { color: '#8B949E', marginTop: 12, fontSize: 14 },
  empty: {
    position: 'absolute',
    bottom: 80,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(13,17,23,0.85)',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  emptyTitle: { color: '#E6EDF3', fontSize: 16, fontWeight: '600' },
  emptySub: { color: '#8B949E', fontSize: 13, marginTop: 4 },
});

export default MapScreen;