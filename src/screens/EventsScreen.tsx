import React, { useState } from 'react';
import { View, FlatList, Text, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { RoadSenseEvent } from '../types';
import EventCard from '../components/EventCard';
import { colors } from '../theme';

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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  chips: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  chipActive: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
  chipText: { color: colors.muted, fontWeight: '600', fontSize: 13 },
  chipTextActive: { color: colors.accent },
  count: { marginLeft: 'auto', color: colors.muted, fontSize: 12.5 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  emptySub: { color: colors.muted, fontSize: 13, marginTop: 4 },
});

export default EventsScreen;