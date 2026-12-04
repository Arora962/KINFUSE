import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { RoadSenseEvent } from '../types';
import EventCard from '../components/EventCard';
import StatCard from '../components/StatCard';
import SimulateButton from '../components/SimulateButton';
import Icon from '../components/Icon';
import { Palette, useTheme, cardStyle } from '../theme';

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

const DashboardScreen: React.FC<Props> = ({ events, onSimulate, onOpenEvent, onSeeAll }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const live = useLiveReadings();

  const sorted = [...events].sort((a, b) => b.timestamp - a.timestamp);
  const high = events.filter((e) => e.severity >= 4).length;
  const avg = events.length ? events.reduce((s, e) => s + e.severity, 0) / events.length : 0;
  const score = Math.max(35, Math.min(98, Math.round(100 - events.length * 1.2 - high * 2)));
  const scoreLabel = score >= 80 ? 'Good' : score >= 60 ? 'Fair' : 'Risky';
  const scoreColor = score >= 80 ? colors.green : score >= 60 ? colors.amber : colors.red;
  const hotspots = new Set(events.map((e) => e.place).filter(Boolean)).size;

  const LiveTile = ({
    label,
    value,
    unit,
    color,
  }: {
    label: string;
    value: string;
    unit: string;
    color: string;
  }) => (
    <View style={styles.liveTile}>
      <Text style={styles.liveLabel}>{label}</Text>
      <Text style={[styles.liveValue, { color }]}>{value}</Text>
      <Text style={styles.liveUnit}>{unit}</Text>
    </View>
  );

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{ paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.banner}>
        <Icon name="info" size={16} color={colors.amber} />
        <Text style={styles.bannerText}>Hardware not connected. Showing sample data.</Text>
      </View>

      <View style={styles.hero}>
        <Text style={styles.heroLabel}>Demo safety score</Text>
        <View style={styles.heroRow}>
          <Text style={[styles.heroScore, { color: scoreColor }]}>{score}</Text>
          <Text style={styles.heroMax}>/100</Text>
          <View style={[styles.pill, { backgroundColor: scoreColor + '1F' }]}>
            <Text style={[styles.pillText, { color: scoreColor }]}>{scoreLabel}</Text>
          </View>
        </View>
        <View style={styles.track}>
          <View
            style={{
              width: `${score}%` as `${number}%`,
              height: 6,
              borderRadius: 3,
              backgroundColor: scoreColor,
            }}
          />
        </View>
        <Text style={styles.heroSub}>
          Based on {events.length} sample near-miss events
        </Text>
      </View>

      <Text style={styles.section}>Simulated sensor readings</Text>
      <View style={styles.row}>
        <LiveTile label="Speed" value={live.speed.toFixed(0)} unit="km/h" color={colors.accent} />
        <LiveTile
          label="Obstacle"
          value={live.distance.toFixed(0)}
          unit="cm ahead"
          color={live.distance < 160 ? colors.red : colors.text}
        />
        <LiveTile label="Jerk" value={live.jerk.toFixed(1)} unit="m/s³" color={colors.amber} />
      </View>

      <View style={[styles.row, { marginTop: 10 }]}>
        <StatCard label="Events" value={events.length} sub="today" icon="alert" />
        <StatCard label="Avg severity" value={avg.toFixed(1)} sub="out of 5" icon="trending" />
        <StatCard label="Hotspots" value={hotspots} sub="areas" icon="pin" />
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.section2}>Latest alerts</Text>
        <TouchableOpacity style={styles.linkRow} onPress={onSeeAll}>
          <Text style={styles.link}>See all</Text>
          <Icon name="chevron" size={16} color={colors.accent} />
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

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: c.bg },
    banner: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.amber + '1A',
      borderRadius: 10,
      marginHorizontal: 16,
      marginTop: 12,
      paddingVertical: 10,
      paddingHorizontal: 12,
      gap: 8,
    },
    bannerText: { color: c.text, fontSize: 12.5, flex: 1 },
    hero: { ...cardStyle(c), marginHorizontal: 16, marginTop: 12, padding: 18 },
    heroLabel: { color: c.muted, fontSize: 13, fontWeight: '500' },
    heroRow: { flexDirection: 'row', alignItems: 'flex-end', marginTop: 4 },
    heroScore: { fontSize: 48, fontWeight: '700', lineHeight: 54 },
    heroMax: { color: c.muted, fontSize: 16, marginBottom: 7, marginLeft: 4 },
    pill: { marginLeft: 'auto', paddingHorizontal: 11, paddingVertical: 4, borderRadius: 8, marginBottom: 9 },
    pillText: { fontWeight: '600', fontSize: 12.5 },
    track: { height: 6, borderRadius: 3, backgroundColor: c.surfaceAlt, marginTop: 8 },
    heroSub: { color: c.muted, fontSize: 12.5, marginTop: 10 },
    section: { color: c.text, fontSize: 16, fontWeight: '600', marginHorizontal: 16, marginTop: 20, marginBottom: 10 },
    section2: { color: c.text, fontSize: 16, fontWeight: '600' },
    sectionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: 16,
      marginTop: 22,
      marginBottom: 6,
    },
    linkRow: { flexDirection: 'row', alignItems: 'center' },
    link: { color: c.accent, fontSize: 13.5, fontWeight: '600' },
    row: { flexDirection: 'row', paddingHorizontal: 16, gap: 10 },
    liveTile: { ...cardStyle(c), flex: 1, alignItems: 'center', padding: 14 },
    liveLabel: { color: c.muted, fontSize: 12, fontWeight: '500' },
    liveValue: { fontSize: 28, fontWeight: '700', marginTop: 6 },
    liveUnit: { color: c.muted, fontSize: 11, marginTop: 2 },
  });

export default DashboardScreen;