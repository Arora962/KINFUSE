import React from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { RoadSenseEvent } from '../types';
import EventCard from '../components/EventCard';

interface Props {
  events: RoadSenseEvent[];
  loading: boolean;
  onRefresh: () => void;
}

const EventsScreen: React.FC<Props> = ({ events, loading, onRefresh }) => {
  const sorted = [...events].sort((a, b) => b.timestamp - a.timestamp);

  if (loading && events.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#238636" size="large" />
        <Text style={styles.loadText}>Loading events…</Text>
      </View>
    );
  }

  if (events.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>No events yet</Text>
        <Text style={styles.emptySub}>
          Tap "Simulate Near Miss" to create one
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.eventId}
        renderItem={({ item }) => <EventCard event={item} />}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={onRefresh}
            tintColor="#238636"
            colors={['#238636']}
            progressBackgroundColor="#161B22"
          />
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1117' },
  list: { paddingVertical: 8 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D1117',
    paddingHorizontal: 32,
  },
  loadText: { color: '#8B949E', marginTop: 12, fontSize: 14 },
  emptyTitle: {
    color: '#E6EDF3',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptySub: {
    color: '#8B949E',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default EventsScreen;
