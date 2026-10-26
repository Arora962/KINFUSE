import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { RoadSenseEvent } from '../types';
import { WEEKLY } from '../data/mockData';
import Icon from '../components/Icon';
import { Palette, useTheme, cardStyle, severityColor, classIcon, classLabel } from '../theme';

const InsightsScreen: React.FC<{ events: RoadSenseEvent[] }> = ({ events }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const maxWeek = Math.max(...WEEKLY.map((w) => w.n));

  const classes = ['pedestrian', 'two-wheeler', 'vehicle', 'none'].map((c) => ({
    c,
    n: events.filter((e) => e.object_class === c).length,
  }));
  const maxClass = Math.max(1, ...classes.map((x) => x.n));

  const sev = [1, 2, 3, 4, 5].map((s) => ({
    s,
    n: events.filter((e) => e.severity === s).length,
  }));
  const maxSev = Math.max(1, ...sev.map((x) => x.n));

  const placeCount: Record<string, number> = {};
  events.forEach((e) => {
    if (e.place) placeCount[e.place] = (placeCount[e.place] || 0) + 1;
  });
  const top = Object.entries(placeCount).sort((a, b) => b[1] - a[1]).slice(0, 4);

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{ padding: 16, paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>This week</Text>
        <Text style={styles.cardSub}>Near-miss events per day</Text>
        <View style={styles.barsRow}>
          {WEEKLY.map((w) => (
            <View key={w.d} style={styles.barCol}>
              <Text style={styles.barVal}>{w.n}</Text>
              <View
                style={{
                  height: (w.n / maxWeek) * 100,
                  width: 22,
                  borderRadius: 5,
                  backgroundColor: w.n === maxWeek ? colors.red : colors.accent,
                }}
              />
              <Text style={styles.barLabel}>{w.d}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Severity distribution</Text>
        <View style={styles.barsRow}>
          {sev.map((x) => (
            <View key={x.s} style={styles.barCol}>
              <Text style={styles.barVal}>{x.n}</Text>
              <View
                style={{
                  height: Math.max(6, (x.n / maxSev) * 80),
                  width: 30,
                  borderRadius: 5,
                  backgroundColor: severityColor(x.s, colors),
                }}
              />
              <Text style={styles.barLabel}>Lv {x.s}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Objects involved</Text>
        {classes.map((x) => (
          <View key={x.c} style={styles.hRow}>
            <View style={styles.hLabelWrap}>
              <Icon name={classIcon(x.c)} size={16} color={colors.muted} />
              <Text style={styles.hLabel}>{classLabel(x.c)}</Text>
            </View>
            <View style={styles.hTrack}>
              <View
                style={{
                  width: `${(x.n / maxClass) * 100}%` as `${number}%`,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: colors.accent,
                }}
              />
            </View>
            <Text style={styles.hVal}>{x.n}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Top hotspots</Text>
        {top.map(([name, n], i) => (
          <View key={name} style={styles.spotRow}>
            <View style={styles.rank}>
              <Text style={styles.rankText}>{i + 1}</Text>
            </View>
            <Text style={styles.spotName}>{name}</Text>
            <Text style={styles.spotCount}>{n} events</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: c.bg },
    card: { ...cardStyle(c), marginBottom: 12 },
    cardTitle: { color: c.text, fontSize: 15.5, fontWeight: '600' },
    cardSub: { color: c.muted, fontSize: 12, marginTop: 2 },
    barsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', marginTop: 16, minHeight: 140 },
    barCol: { alignItems: 'center', justifyContent: 'flex-end' },
    barVal: { color: c.muted, fontSize: 11, marginBottom: 4, fontWeight: '500' },
    barLabel: { color: c.muted, fontSize: 11, marginTop: 6 },
    hRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
    hLabelWrap: { flexDirection: 'row', alignItems: 'center', width: 130, gap: 8 },
    hLabel: { color: c.text, fontSize: 13, textTransform: 'capitalize' },
    hTrack: { flex: 1, height: 6, borderRadius: 3, backgroundColor: c.surfaceAlt },
    hVal: { color: c.muted, width: 28, textAlign: 'right', fontSize: 13, fontWeight: '600' },
    spotRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
    rank: { width: 26, height: 26, borderRadius: 8, backgroundColor: c.accentSoft, justifyContent: 'center', alignItems: 'center' },
    rankText: { color: c.accent, fontWeight: '700', fontSize: 12 },
    spotName: { color: c.text, fontSize: 14, fontWeight: '500', marginLeft: 12, flex: 1 },
    spotCount: { color: c.muted, fontSize: 12.5 },
  });

export default InsightsScreen;