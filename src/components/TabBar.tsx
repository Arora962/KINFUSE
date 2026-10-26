import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export type Tab = 'map' | 'events';

interface Props {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const TabBar: React.FC<Props> = ({ activeTab, onTabChange }) => (
  <View style={styles.container}>
    <TabBtn
      label="Hotspot Map"
      icon="🗺"
      active={activeTab === 'map'}
      onPress={() => onTabChange('map')}
    />
    <TabBtn
      label="Recent Events"
      icon="📋"
      active={activeTab === 'events'}
      onPress={() => onTabChange('events')}
    />
  </View>
);

const TabBtn: React.FC<{
  label: string;
  icon: string;
  active: boolean;
  onPress: () => void;
}> = ({ label, icon, active, onPress }) => (
  <TouchableOpacity
    style={[styles.tab, active && styles.activeTab]}
    onPress={onPress}
  >
    <Text style={styles.icon}>{icon}</Text>
    <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#0D1117',
    borderTopWidth: 1,
    borderTopColor: '#30363D',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  activeTab: {
    borderTopWidth: 2,
    borderTopColor: '#238636',
  },
  icon: {
    fontSize: 20,
    marginBottom: 2,
  },
  label: {
    color: '#8B949E',
    fontSize: 12,
    fontWeight: '500',
  },
  activeLabel: {
    color: '#E6EDF3',
    fontWeight: '700',
  },
});

export default TabBar;
