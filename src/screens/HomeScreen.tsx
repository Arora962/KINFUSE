import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TabBar, { Tab } from '../components/TabBar';
import DashboardScreen from './DashboardScreen';
import MapScreen from './MapScreen';
import EventsScreen from './EventsScreen';
import InsightsScreen from './InsightsScreen';
import DeviceScreen from './DeviceScreen';
import EventDetailModal from './EventDetailModal';
import { RoadSenseEvent } from '../types';
import { MOCK_EVENTS, createSimulatedEvent } from '../data/mockData';
import { colors } from '../theme';

const TITLES: Record<Tab, { title: string; sub: string }> = {
  home: { title: 'RoadSense AI ⚡', sub: 'Near-Miss Detection' },
  map: { title: 'Hotspot Map', sub: 'Where near-misses happen' },
  events: { title: 'Recent Events', sub: 'Detected by your device' },
  insights: { title: 'Insights', sub: 'Trends & analytics' },
  device: { title: 'My Device', sub: 'Sensors & settings' },
};

const HomeScreen: React.FC = () => {
  const [tab, setTab] = useState<Tab>('home');
  // ✅ Starts with hardcoded data. No fetch(), no backend, no setInterval.
  const [events, setEvents] = useState<RoadSenseEvent[]>(MOCK_EVENTS);
  const [selected, setSelected] = useState<RoadSenseEvent | null>(null);

  // ✅ Replaces POST /api/simulate: just adds a fake event locally
  const simulate = async () => {
    await new Promise<void>((r) => setTimeout(r, 900));
    setEvents((prev) => [createSimulatedEvent(), ...prev]);
  };

  const t = TITLES[tab];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.sub}>{t.sub}</Text>
        </View>
        <View style={styles.demoPill}>
          <Text style={styles.demoText}>● DEMO</Text>
        </View>
      </View>

      <View style={{ flex: 1 }}>
        {tab === 'home' && (
          <DashboardScreen
            events={events}
            onSimulate={simulate}
            onOpenEvent={setSelected}
            onSeeAll={() => setTab('events')}
          />
        )}
        {tab === 'map' && <MapScreen events={events} />}
        {tab === 'events' && <EventsScreen events={events} onOpenEvent={setSelected} />}
        {tab === 'insights' && <InsightsScreen events={events} />}
        {tab === 'device' && <DeviceScreen />}
      </View>

      <TabBar activeTab={tab} onTabChange={setTab} />
      <EventDetailModal event={selected} onClose={() => setSelected(null)} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { color: colors.text, fontSize: 22, fontWeight: '800', letterSpacing: 0.3 },
  sub: { color: colors.muted, fontSize: 13, marginTop: 2 },
  demoPill: {
    backgroundColor: 'rgba(255,176,32,0.14)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  demoText: { color: colors.amber, fontSize: 11, fontWeight: '800' },
});

export default HomeScreen;