import React, { useState, useMemo } from 'react';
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
import { Palette, useTheme } from '../theme';

const TITLES: Record<Tab, { title: string; sub: string }> = {
  home: {
    title: 'KINFUSE',
    sub: 'Intelligent edge safety',
  },
  map: {
    title: 'Hazard map',
    sub: 'Near-miss event locations',
  },
  events: {
    title: 'Recent events',
    sub: 'Near-miss event records',
  },
  insights: {
    title: 'Insights',
    sub: 'Trends and analytics',
  },
  device: {
    title: 'My device',
    sub: 'Sensors and settings',
  },
};

const HomeScreen: React.FC = () => {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const [tab, setTab] = useState<Tab>('home');
  // Starts with hardcoded data. No fetch(), no backend, no setInterval.
  const [events, setEvents] = useState<RoadSenseEvent[]>(MOCK_EVENTS);
  const [selected, setSelected] = useState<RoadSenseEvent | null>(null);

  // Replaces POST /api/simulate: just adds a fake event locally
  const simulate = async () => {
    await new Promise<void>((r) => setTimeout(r, 900));
    setEvents((prev) => [createSimulatedEvent(), ...prev]);
  };

  const t = TITLES[tab];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.bg}
      />
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.sub}>{t.sub}</Text>
        </View>
        <View style={styles.demoPill}>
          <Text style={styles.demoText}>Demo</Text>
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

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: c.surface },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 10,
      paddingBottom: 12,
      backgroundColor: c.surface,
      borderBottomWidth: 1,
      borderBottomColor: c.border,
    },
    title: { color: c.text, fontSize: 20, fontWeight: '700' },
    sub: { color: c.muted, fontSize: 13, marginTop: 2 },
    demoPill: {
      borderWidth: 1,
      borderColor: c.amber,
      borderRadius: 8,
      paddingHorizontal: 9,
      paddingVertical: 3,
    },
    demoText: { color: c.amber, fontSize: 11.5, fontWeight: '600' },
  });

export default HomeScreen;