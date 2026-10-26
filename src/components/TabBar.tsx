import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon, { IconName } from './Icon';
import { Palette, useTheme } from '../theme';

export type Tab = 'home' | 'map' | 'events' | 'insights' | 'device';

const TABS: { key: Tab; label: string; icon: IconName }[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'map', label: 'Map', icon: 'map' },
  { key: 'events', label: 'Events', icon: 'list' },
  { key: 'insights', label: 'Insights', icon: 'chart' },
  { key: 'device', label: 'Device', icon: 'radio' },
];

interface Props {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const TabBar: React.FC<Props> = ({ activeTab, onTabChange }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      {TABS.map((t) => {
        const active = t.key === activeTab;
        const color = active ? colors.accent : colors.muted;
        return (
          <TouchableOpacity
            key={t.key}
            style={styles.tab}
            onPress={() => onTabChange(t.key)}
            activeOpacity={0.7}
          >
            <View style={[styles.indicator, active && { backgroundColor: colors.accent }]} />
            <Icon name={t.icon} size={22} color={color} strokeWidth={active ? 2.2 : 1.8} />
            <Text style={[styles.label, { color }]}>{t.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: c.surface,
      borderTopWidth: 1,
      borderTopColor: c.border,
    },
    tab: { flex: 1, alignItems: 'center', paddingBottom: 8 },
    indicator: { height: 3, width: 28, borderRadius: 2, marginBottom: 8, backgroundColor: 'transparent' },
    label: { fontSize: 11, fontWeight: '600', marginTop: 4 },
  });

export default TabBar;