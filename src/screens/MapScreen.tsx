import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { RoadSenseEvent } from '../types';
import { Palette, useTheme, severityColor, classLabel, timeAgo } from '../theme';

interface Props {
  events: RoadSenseEvent[];
}

const buildHtml = (
  markers: { lat: number; lon: number; color: string; severity: number; label: string; ago: string }[],
  isDark: boolean,
  bg: string,
  fg: string,
): string => `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map { height: 100%; margin: 0; padding: 0; background: ${bg}; color: ${fg}; font-family: sans-serif; }
    .rs-pin { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
      color: #fff; font-weight: 700; font-size: 12px; border: 2px solid #fff; box-shadow: 0 1px 5px rgba(0,0,0,0.4); }
    .nomap { display:flex; height:100%; align-items:center; justify-content:center; text-align:center; padding:24px; }
    ${isDark ? '.leaflet-tile-pane { filter: invert(1) hue-rotate(180deg) brightness(0.9) contrast(0.9) saturate(0.6); }' : ''}
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    if (typeof L === 'undefined') {
      document.body.innerHTML = '<div class="nomap">Map needs an internet connection.<br/>Connect to Wi-Fi or mobile data to see hotspots.</div>';
    } else {
      const map = L.map('map', { zoomControl: false }).setView([12.9716, 77.5946], 12);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      const markers = ${JSON.stringify(markers)};
      markers.forEach(function (m) {
        L.circle([m.lat, m.lon], { radius: 120 + m.severity * 45, color: m.color, fillColor: m.color, fillOpacity: 0.18, weight: 1 }).addTo(map);
        const icon = L.divIcon({
          className: '',
          html: '<div class="rs-pin" style="background:' + m.color + '">' + m.severity + '</div>',
          iconSize: [28, 28], iconAnchor: [14, 14]
        });
        L.marker([m.lat, m.lon], { icon: icon }).addTo(map)
          .bindPopup('<b>Severity ' + m.severity + '/5</b><br/>' + m.label + '<br/>' + m.ago);
      });
      if (markers.length) {
        map.fitBounds(markers.map(function (m) { return [m.lat, m.lon]; }), { padding: [50, 50], maxZoom: 14 });
      }
    }
  </script>
</body>
</html>
`;

const MapScreen: React.FC<Props> = ({ events }) => {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const located = events.filter((e) => e.location);
  const high = located.filter((e) => e.severity >= 4).length;

  const html = useMemo(
    () =>
      buildHtml(
        located.map((e) => ({
          lat: e.location!.lat,
          lon: e.location!.lon,
          color: severityColor(e.severity, colors),
          severity: e.severity,
          label: (e.place ? e.place + ' · ' : '') + classLabel(e.object_class),
          ago: timeAgo(e.timestamp),
        })),
        isDark,
        colors.bg,
        colors.muted,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [events, isDark],
  );

  const Dot = ({ color, label }: { color: string; label: string }) => (
    <View style={styles.dotRow}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.dotLabel}>{label}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html }}
        style={styles.map}
        javaScriptEnabled
        domStorageEnabled
      />

      <View style={styles.legend} pointerEvents="none">
        <Dot color={colors.green} label="Low" />
        <Dot color={colors.amber} label="Moderate" />
        <Dot color={colors.red} label="High" />
      </View>

      <View style={styles.summary} pointerEvents="none">
        <Text style={styles.sumTitle}>{located.length} mapped near-misses</Text>
        <Text style={styles.sumSub}>{high} high-severity hotspots</Text>
      </View>
    </View>
  );
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    container: { flex: 1 },
    map: { flex: 1, backgroundColor: c.bg },
    legend: {
      position: 'absolute',
      top: 12,
      right: 12,
      backgroundColor: c.surface,
      borderRadius: 10,
      padding: 10,
      borderWidth: 1,
      borderColor: c.border,
    },
    dotRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 2 },
    dot: { width: 9, height: 9, borderRadius: 5, marginRight: 8 },
    dotLabel: { color: c.text, fontSize: 12 },
    summary: {
      position: 'absolute',
      bottom: 14,
      left: 14,
      right: 14,
      backgroundColor: c.surface,
      borderRadius: 12,
      padding: 14,
      borderWidth: 1,
      borderColor: c.border,
    },
    sumTitle: { color: c.text, fontSize: 15, fontWeight: '600' },
    sumSub: { color: c.muted, fontSize: 12.5, marginTop: 2 },
  });

export default MapScreen;