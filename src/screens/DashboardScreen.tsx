import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { RoadSenseEvent } from '../types';
import EventCard from '../components/EventCard';
import StatCard from '../components/StatCard';
import SimulateButton from '../components/SimulateButton';
import { colors, card } from '../theme';

interface Props {
  events: RoadSenseEvent[];
  onSimulate: () => Promise<void>;
  onOpenEvent: (e: RoadSenseEvent) => void;
  onSeeAll: () => void;
}

// Fake "live" sensor values that change every 1.5s (no hardware needed)
const useLiveReadings = () => {
  const [r, setR] = useState({ speed: 34, distance: 240, jerk: 1.2 });
  useEffect(() => {
    const id = setInterval(() => {
      setR({
        speed: 28 + Math.random() * 14,
        distance: 120 + Math.random() * 280,
        jerk: 0.4 + Math.random() * 2.4,
      });
    }, 1500);
    return () => clearInterval(id);
  }, []);
  return r;
};

const LiveTile: React.FC<{ label: string; value: string; unit: string; color: string }> = ({
  label,
  value,
  unit,
  color,
}) => (
  <View style={styles.liveTile}>
    <Text style={styles.liveLabel}>{label}</Text>
    <Text style={[styles.liveValue, { color }]}>{value}</Text>
    <Text style={styles.liveUnit}>{unit}</Text>
  </View>
);

const DashboardScreen: React.FC<Props> = ({ events, onSimulate, onOpenEvent, onSeeAll }) => {
  const live = useLiveReadings();

  const sorted = [...events].sort((a, b) => b.timestamp - a.timestamp);
  const high = events.filter((e) => e.severity >= 4).length;
  const avg = events.length
    ? events.reduce((s, e) => s + e.severity, 0) / events.length
    : 0;
  const score = Math.max(35, Math.min(98, Math.round(100 - events.length * 1.2 - high * 2)));
  const scoreLabel = score >= 80 ? 'Good' : score >= 60 ? 'Fair' : 'Risky';
  const scoreColor = score >= 80 ? colors.green : score >= 60 ? colors.amber : colors.red;
  const hotspots = new Set(events.map((e) => e.place).filter(Boolean)).size;

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{ paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          🔌 Hardware not connected · showing sample data
        </Text>
      </View>

      <View style={styles.hero}>
        <Text style={styles.heroLabel}>ROAD SAFETY SCORE</Text>
        <View style={styles.heroRow}>
          <Text style={[styles.heroScore, { color: scoreColor }]}>{score}</Text>
          <Text style={styles.heroMax}>/100</Text>
          <View style={[styles.pill, { backgroundColor: scoreColor + '26' }]}>
            <Text style={[styles.pillText, { color: scoreColor }]}>{scoreLabel}</Text>
          </View>
        </View>
        <View style={styles.track}>
          <View
            style={{
              width: `${score}%` as `${number}%`,
              height: 8,
              borderRadius: 4,
              backgroundColor: scoreColor,
            }}
          />
        </View>
        <Text style={styles.heroSub}>
          Based on {events.length} near-miss events on your recent trips
        </Text>
      </View>

      <Text style={styles.section}>Live Sensors</Text>
      <View style={styles.row}>
        <LiveTile label="Speed" value={live.speed.toFixed(0)} unit="km/h" color={colors.blue} />
        <LiveTile
          label="Obstacle"
          value={live.distance.toFixed(0)}
          unit="cm ahead"
          color={live.distance < 160 ? colors.red : colors.accent}
        />
        <LiveTile label="Jerk" value={live.jerk.toFixed(1)} unit="m/s³" color={colors.amber} />
      </View>

      <View style={[styles.row, { marginTop: 12 }]}>
        <StatCard label="Events" value={events.length} sub="today" icon="⚠️" />
        <StatCard label="Avg Severity" value={avg.toFixed(1)} sub="out of 5" icon="📈" color={colors.amber} />
        <StatCard label="Hotspots" value={hotspots} sub="areas" icon="📍" color={colors.red} />
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.section2}>Latest Alerts</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.link}>See all →</Text>
        </TouchableOpacity>
      </View>
      {sorted.slice(0, 3).map((e) => (
        <EventCard key={e.eventId} event={e} onPress={onOpenEvent} />
      ))}

      <View style={{ paddingHorizontal: 16, marginTop: 18 }}>
        <SimulateButton onSimulate={onSimulate} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  banner: {
    backgroundColor: 'rgba(255,176,32,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,176,32,0.35)',
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  bannerText: { color: colors.amber, fontSize: 12.5, fontWeight: '600', textAlign: 'center' },
  hero: { ...card, marginHorizontal: 16, marginTop: 12, padding: 18 },
  heroLabel: { color: colors.muted, fontSize: 11.5, fontWeight: '700', letterSpacing: 1 },
  heroRow: { flexDirection: 'row', alignItems: 'flex-end', marginTop: 6 },
  heroScore: { fontSize: 54, fontWeight: '900', lineHeight: 60 },
  heroMax: { color: colors.muted, fontSize: 18, marginBottom: 8, marginLeft: 4 },
  pill: { marginLeft: 'auto', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12, marginBottom: 10 },
  pillText: { fontWeight: '800', fontSize: 13 },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.surfaceAlt, marginTop: 8 },
  heroSub: { color: colors.muted, fontSize: 12.5, marginTop: 10 },
  section: { color: colors.text, fontSize: 17, fontWeight: '800', marginHorizontal: 16, marginTop: 20, marginBottom: 10 },
  section2: { color: colors.text, fontSize: 17, fontWeight: '800' },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 22,
    marginBottom: 6,
  },
  link: { color: colors.accent, fontSize: 13, fontWeight: '700' },
  row: { flexDirection: 'row', paddingHorizontal: 16, gap: 10 },
  liveTile: { ...card, flex: 1, alignItems: 'center', padding: 14 },
  liveLabel: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  liveValue: { fontSize: 30, fontWeight: '800', marginTop: 6 },
  liveUnit: { color: colors.muted, fontSize: 11, marginTop: 2 },
});

export default DashboardScreen;