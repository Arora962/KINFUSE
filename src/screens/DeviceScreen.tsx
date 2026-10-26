import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import { MOCK_DEVICE } from '../data/mockData';
import { colors, card } from '../theme';

const DeviceScreen: React.FC = () => {
  const [alerts, setAlerts] = useState(true);
  const [haptic, setHaptic] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [sens, setSens] = useState<'Low' | 'Medium' | 'High'>('Medium');

  return (
    <ScrollView style={styles.root} contentContainerStyle={{ padding: 16, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
      <View style={styles.deviceCard}>
        <View style={styles.deviceIcon}>
          <Text style={{ fontSize: 28 }}>📡</Text>
        </View>
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={styles.deviceName}>{MOCK_DEVICE.name}</Text>
          <Text style={styles.deviceId}>ID: {MOCK_DEVICE.id}</Text>
          <View style={styles.statusPill}>
            <Text style={styles.statusText}>● Demo mode</Text>
          </View>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.battery}>🔋 {MOCK_DEVICE.battery}%</Text>
          <Text style={styles.sync}>Synced {MOCK_DEVICE.lastSync}</Text>
        </View>
      </View>

      <Text style={styles.section}>Sensors</Text>
      <View style={styles.card}>
        {MOCK_DEVICE.sensors.map((s, i) => (
          <View key={s.name} style={[styles.sensorRow, i > 0 && styles.divider]}>
            <Text style={{ fontSize: 22 }}>{s.icon}</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.sensorName}>{s.name}</Text>
              <Text style={styles.sensorDetail}>{s.detail}</Text>
            </View>
            <Text style={styles.sensorValue}>{s.value}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.section}>Detection Sensitivity</Text>
      <View style={styles.segment}>
        {(['Low', 'Medium', 'High'] as const).map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.segBtn, sens === s && styles.segActive]}
            onPress={() => setSens(s)}
          >
            <Text style={[styles.segText, sens === s && styles.segTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.section}>Preferences</Text>
      <View style={styles.card}>
        <ToggleRow label="Near-miss alerts" value={alerts} onChange={setAlerts} />
        <ToggleRow label="Haptic feedback" value={haptic} onChange={setHaptic} divider />
        <ToggleRow label="Auto-sync events" value={autoSync} onChange={setAutoSync} divider />
      </View>

      <TouchableOpacity
        style={styles.reconnect}
        onPress={() =>
          Alert.alert('Demo mode', 'Hardware is not available right now. The app is running with sample data.')
        }
      >
        <Text style={styles.reconnectText}>Reconnect Device</Text>
      </TouchableOpacity>

      <Text style={styles.version}>RoadSense AI · v0.0.1</Text>
    </ScrollView>
  );
};

const ToggleRow: React.FC<{
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  divider?: boolean;
}> = ({ label, value, onChange, divider }) => (
  <View style={[styles.toggleRow, divider && styles.divider]}>
    <Text style={styles.toggleLabel}>{label}</Text>
    <Switch
      value={value}
      onValueChange={onChange}
      trackColor={{ false: colors.border, true: colors.accent }}
      thumbColor="#FFFFFF"
    />
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  deviceCard: { ...card, flexDirection: 'row', alignItems: 'center', padding: 18 },
  deviceIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: colors.accentSoft, justifyContent: 'center', alignItems: 'center' },
  deviceName: { color: colors.text, fontSize: 17, fontWeight: '800' },
  deviceId: { color: colors.muted, fontSize: 12, marginTop: 2 },
  statusPill: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,176,32,0.15)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 3, marginTop: 8 },
  statusText: { color: colors.amber, fontSize: 11.5, fontWeight: '700' },
  battery: { color: colors.text, fontSize: 14, fontWeight: '700' },
  sync: { color: colors.muted, fontSize: 11, marginTop: 4 },
  section: { color: colors.text, fontSize: 16, fontWeight: '800', marginTop: 22, marginBottom: 10 },
  card: { ...card, paddingVertical: 6 },
  sensorRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  divider: { borderTopWidth: 1, borderTopColor: colors.border },
  sensorName: { color: colors.text, fontSize: 14, fontWeight: '700' },
  sensorDetail: { color: colors.muted, fontSize: 12, marginTop: 2 },
  sensorValue: { color: colors.amber, fontSize: 12, fontWeight: '700' },
  segment: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 4 },
  segBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  segActive: { backgroundColor: colors.accent },
  segText: { color: colors.muted, fontWeight: '700' },
  segTextActive: { color: '#06241B' },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  toggleLabel: { color: colors.text, fontSize: 14.5, fontWeight: '600' },
  reconnect: { marginTop: 22, borderWidth: 1, borderColor: colors.accent, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  reconnectText: { color: colors.accent, fontWeight: '800', fontSize: 15 },
  version: { color: colors.muted, textAlign: 'center', marginTop: 18, fontSize: 12 },
});

export default DeviceScreen;