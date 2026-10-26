import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import TabBar, { Tab } from '../components/TabBar';
import SimulateButton from '../components/SimulateButton';
import MapScreen from './MapScreen';
import EventsScreen from './EventsScreen';
import { RoadSenseEvent } from '../types';
import { ENDPOINTS } from '../config/api';

const REFRESH_MS = 15000;

const HomeScreen: React.FC = () => {
  const [tab, setTab] = useState<Tab>('map');
  const [events, setEvents] = useState<RoadSenseEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchEvents = useCallback(async () => {
    try {
      const res = await fetch(ENDPOINTS.events);
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      setEvents(await res.json());
      setError(null);
    } catch (err: any) {
      setError(err?.message || 'Network error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  useEffect(() => {
    timer.current = setInterval(fetchEvents, REFRESH_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [fetchEvents]);

  const refresh = useCallback(() => {
    setLoading(true);
    fetchEvents();
  }, [fetchEvents]);

  const simulate = async () => {
    const res = await fetch(ENDPOINTS.simulate, { method: 'POST' });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.error || `Server error ${res.status}`);
    }
    fetchEvents();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1117" />
      <View style={styles.root}>
        <View style={styles.header}>
          <View>
            <View style={styles.titleRow}>
              <Text style={styles.title}>RoadSense AI</Text>
              <Text style={styles.bolt}>⚡</Text>
            </View>
            <Text style={styles.sub}>Near-Miss Detection</Text>
          </View>
          <TouchableOpacity onPress={refresh} style={styles.refreshBtn}>
            <Text style={styles.refreshIcon}>↻</Text>
          </TouchableOpacity>
        </View>

        {error && (
          <View style={styles.errBar}>
            <Text style={styles.errText}>⚠ {error}</Text>
          </View>
        )}

        <View style={styles.content}>
          {tab === 'map' ? (
            <MapScreen events={events} loading={loading} />
          ) : (
            <EventsScreen events={events} loading={loading} onRefresh={refresh} />
          )}
        </View>

        <View style={styles.bottom}>
          <SimulateButton onSimulate={simulate} />
          <TabBar activeTab={tab} onTabChange={setTab} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0D1117' },
  root: { flex: 1, backgroundColor: '#0D1117' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#0D1117',
    borderBottomWidth: 1,
    borderBottomColor: '#21262D',
  },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  title: { color: '#E6EDF3', fontSize: 22, fontWeight: '700', letterSpacing: 0.5 },
  bolt: { fontSize: 22, marginLeft: 6 },
  sub: { color: '#8B949E', fontSize: 13, marginTop: 2, letterSpacing: 0.3 },
  refreshBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#21262D',
    justifyContent: 'center', alignItems: 'center',
  },
  refreshIcon: { color: '#E6EDF3', fontSize: 20 },
  errBar: {
    backgroundColor: '#3D1A1A', paddingVertical: 8, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: '#581C1C',
  },
  errText: { color: '#FF6B6B', fontSize: 13 },
  content: { flex: 1 },
  bottom: { backgroundColor: '#0D1117', borderTopWidth: 1, borderTopColor: '#21262D' },
});

export default HomeScreen;