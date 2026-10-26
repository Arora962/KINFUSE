import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';

export type Tab = 'home' | 'map' | 'events' | 'insights' | 'device';

const TABS: { key: Tab; label: string; icon: string }[] = [
  { key: 'home', label: 'Home', icon: '🏠' },
  { key: 'map', label: 'Map', icon: '🗺️' },
  { key: 'events', label: 'Events', icon: '📋' },
  { key: 'insights', label: 'Insights', icon: '📊' },
  { key: 'device', label: 'Device', icon: '📡' },
];

interface Props {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const TabBar: React.FC<Props> = ({ activeTab, onTabChange }) => (
  <View style={styles.container}>
    {TABS.map((t) => {
      const active = t.key === activeTab;
      return (
        <TouchableOpacity
          key={t.key}
          style={styles.tab}
          onPress={() => onTabChange(t.key)}
          activeOpacity={0.7}
        >
          <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
            <Text style={styles.icon}>{t.icon}</Text>
          </View>
          <Text style={[styles.label, active && styles.labelActive]}>{t.label}</Text>
        </TouchableOpacity>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 6,
    paddingBottom: 6,
  },
  tab: { flex: 1, alignItems: 'center' },
  iconWrap: {
    width: 48,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapActive: { backgroundColor: colors.accentSoft },
  icon: { fontSize: 18 },
  label: { color: colors.muted, fontSize: 11, fontWeight: '600', marginTop: 2 },
  labelActive: { color: colors.accent },
});

export default TabBar;