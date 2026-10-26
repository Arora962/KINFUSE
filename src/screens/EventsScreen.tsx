import React, { useState, useMemo } from 'react';
import { View, FlatList, Text, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { RoadSenseEvent } from '../types';
import EventCard from '../components/EventCard';
import { Palette, useTheme } from '../theme';

interface Props {
  events: RoadSenseEvent[];
  onOpenEvent: (e: RoadSenseEvent) => void;
}

type Filter = 'all' | 'high' | 'medium' | 'low';
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'high', label: 'High' },
  { key: 'medium', label: 'Medium' },
  { key: 'low', label: 'Low' },
];

const match = (f: Filter, s: number) =>
  f === 'all' || (f === 'high' && s >= 4) || (f === 'medium' && s === 3) || (f === 'low' && s <= 2);

const EventsScreen: React.FC<Props> = ({ events, onOpenEvent }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [filter, setFilter] = useState<Filter>('all');
  const [refreshing, setRefreshing] = useState(false);

  const data = [...events]
    .filter((e) => match(filter, e.severity))
    .sort((a, b) => b.timestamp - a.timestamp);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800); // fake refresh
  };

  return (
    <View style={styles.container}>
      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.key}
            style={[styles.chip, filter === f.key && styles.chipActive]}
            onPress={() => setFilter(f.key)}
          >
            <Text style={[styles.chipText, filter === f.key && styles.chipTextActive]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.count}>{data.length} events</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.eventId}
        renderItem={({ item }) => <EventCard event={item} onPress={onOpenEvent} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.accent}
            colors={[colors.accent]}
            progressBackgroundColor={colors.surface}
          />
        }
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No events in this category</Text>
            <Text style={styles.emptySub}>Try a different filter</Text>
          </View>
        }
      />
    </View>
  );
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: c.bg },
    chips: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
    chip: {
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 8,
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      marginRight: 8,
    },
    chipActive: { backgroundColor: c.accentSoft, borderColor: c.accent },
    chipText: { color: c.muted, fontWeight: '500', fontSize: 13 },
    chipTextActive: { color: c.accent, fontWeight: '600' },
    count: { marginLeft: 'auto', color: c.muted, fontSize: 12.5 },
    empty: { alignItems: 'center', marginTop: 60 },
    emptyTitle: { color: c.text, fontSize: 16, fontWeight: '600' },
    emptySub: { color: c.muted, fontSize: 13, marginTop: 4 },
  });

export default EventsScreen;