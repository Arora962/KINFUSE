import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import { MOCK_DEVICE } from '../data/mockData';
import Icon from '../components/Icon';
import { Palette, useTheme, cardStyle } from '../theme';

const DeviceScreen: React.FC = () => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const [alerts, setAlerts] = useState(true);
  const [haptic, setHaptic] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [sens, setSens] = useState<'Low' | 'Medium' | 'High'>('Medium');

  const ToggleRow = ({
    label,
    value,
    onChange,
    divider,
  }: {
    label: string;
    value: boolean;
    onChange: (v: boolean) => void;
    divider?: boolean;
  }) => (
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

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={{ padding: 16, paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.deviceCard}>
        <View style={styles.deviceIcon}>
          <Icon name="radio" size={26} color={colors.accent} />
        </View>
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={styles.deviceName}>{MOCK_DEVICE.name}</Text>
          <Text style={styles.deviceId}>ID: {MOCK_DEVICE.id}</Text>
          <View style={styles.statusPill}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>Demo mode</Text>
          </View>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <View style={styles.batteryRow}>
            <Icon name="battery" size={18} color={colors.text} />
            <Text style={styles.battery}>{MOCK_DEVICE.battery}%</Text>
          </View>
          <Text style={styles.sync}>Synced {MOCK_DEVICE.lastSync}</Text>
        </View>
      </View>

      <Text style={styles.section}>Sensors</Text>
      <View style={styles.card}>
        {MOCK_DEVICE.sensors.map((s, i) => (
          <View key={s.name} style={[styles.sensorRow, i > 0 && styles.divider]}>
            <View style={styles.sensorIcon}>
              <Icon name={s.icon} size={18} color={colors.accent} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.sensorName}>{s.name}</Text>
              <Text style={styles.sensorDetail}>{s.detail}</Text>
            </View>
            <Text style={styles.sensorValue}>{s.value}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.section}>Detection sensitivity</Text>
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
          Alert.alert(
            'Demo mode',
            'Hardware is not available right now. The app is running with sample data.',
          )
        }
      >
        <Text style={styles.reconnectText}>Reconnect device</Text>
      </TouchableOpacity>

      <Text style={styles.version}>RoadSense AI · v0.0.1</Text>
    </ScrollView>
  );
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: c.bg },
    deviceCard: { ...cardStyle(c), flexDirection: 'row', alignItems: 'center', padding: 16 },
    deviceIcon: { width: 52, height: 52, borderRadius: 14, backgroundColor: c.accentSoft, justifyContent: 'center', alignItems: 'center' },
    deviceName: { color: c.text, fontSize: 16.5, fontWeight: '600' },
    deviceId: { color: c.muted, fontSize: 12, marginTop: 2 },
    statusPill: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', backgroundColor: c.amber + '1F', borderRadius: 8, paddingHorizontal: 9, paddingVertical: 3, marginTop: 8 },
    statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: c.amber, marginRight: 6 },
    statusText: { color: c.amber, fontSize: 11.5, fontWeight: '600' },
    batteryRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    battery: { color: c.text, fontSize: 14, fontWeight: '600' },
    sync: { color: c.muted, fontSize: 11, marginTop: 4 },
    section: { color: c.text, fontSize: 15.5, fontWeight: '600', marginTop: 22, marginBottom: 10 },
    card: { ...cardStyle(c), paddingVertical: 6 },
    sensorRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
    sensorIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: c.accentSoft, justifyContent: 'center', alignItems: 'center' },
    divider: { borderTopWidth: 1, borderTopColor: c.border },
    sensorName: { color: c.text, fontSize: 14, fontWeight: '500' },
    sensorDetail: { color: c.muted, fontSize: 12, marginTop: 2 },
    sensorValue: { color: c.amber, fontSize: 12, fontWeight: '600' },
    segment: { flexDirection: 'row', backgroundColor: c.surface, borderRadius: 12, borderWidth: 1, borderColor: c.border, padding: 4 },
    segBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 9 },
    segActive: { backgroundColor: c.accent },
    segText: { color: c.muted, fontWeight: '500' },
    segTextActive: { color: c.onAccent, fontWeight: '600' },
    toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
    toggleLabel: { color: c.text, fontSize: 14.5 },
    reconnect: { marginTop: 22, borderWidth: 1, borderColor: c.accent, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
    reconnectText: { color: c.accent, fontWeight: '600', fontSize: 15 },
    version: { color: c.muted, textAlign: 'center', marginTop: 18, fontSize: 12 },
  });

export default DeviceScreen;