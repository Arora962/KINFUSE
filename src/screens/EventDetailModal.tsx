import React, { useMemo } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { RoadSenseEvent } from '../types';
import SeverityBadge from '../components/SeverityBadge';
import Icon from '../components/Icon';
import {
  Palette,
  useTheme,
  severityColor,
  severityLabel,
  classIcon,
  classLabel,
  timeAgo,
  formatTime,
} from '../theme';

interface Props {
  event: RoadSenseEvent | null;
  onClose: () => void;
}

const EventDetailModal: React.FC<Props> = ({ event, onClose }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const Box = ({ label, value }: { label: string; value: string }) => (
    <View style={styles.box}>
      <Text style={styles.boxLabel}>{label}</Text>
      <Text style={styles.boxValue}>{value}</Text>
    </View>
  );

  const c = event ? severityColor(event.severity, colors) : colors.accent;

  return (
    <Modal visible={!!event} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={onClose} />
        {event && (
          <View style={styles.sheet}>
            <View style={styles.handle} />
            <View style={styles.head}>
              <View style={[styles.bigIcon, { backgroundColor: c + '1A' }]}>
                <Icon name={classIcon(event.object_class)} size={28} color={c} />
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={styles.title}>{classLabel(event.object_class)}</Text>
                <Text style={styles.sub}>
                  {event.place ?? 'Unknown place'} · {timeAgo(event.timestamp)}
                </Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <SeverityBadge severity={event.severity} size={42} />
                <Text style={[styles.sev, { color: c }]}>{severityLabel(event.severity)}</Text>
              </View>
            </View>

            <View style={styles.grid}>
              <Box label="Distance" value={`${event.distance_cm.toFixed(1)} cm`} />
              <Box label="Jerk" value={`${event.jerk.toFixed(1)} m/s³`} />
              <Box
                label="Speed"
                value={event.location ? `${event.location.speed_kmph.toFixed(1)} km/h` : '—'}
              />
              <Box label="Time" value={formatTime(event.timestamp)} />
            </View>

            <View style={styles.locBox}>
              <Text style={styles.boxLabel}>Coordinates</Text>
              <Text style={styles.boxValue}>
                {event.location
                  ? `${event.location.lat.toFixed(4)}, ${event.location.lon.toFixed(4)}`
                  : 'No GPS fix'}
              </Text>
            </View>

            <Text style={styles.id}>Event ID: {event.eventId.slice(0, 12)}…</Text>

            <TouchableOpacity style={styles.close} onPress={onClose}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
    sheet: {
      backgroundColor: c.surface,
      borderTopLeftRadius: 22,
      borderTopRightRadius: 22,
      padding: 20,
      paddingBottom: 30,
    },
    handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: c.border, marginBottom: 16 },
    head: { flexDirection: 'row', alignItems: 'center' },
    bigIcon: { width: 56, height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
    title: { color: c.text, fontSize: 20, fontWeight: '600', textTransform: 'capitalize' },
    sub: { color: c.muted, fontSize: 13, marginTop: 2 },
    sev: { fontSize: 11, fontWeight: '600', marginTop: 4 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20 },
    box: { width: '48%', backgroundColor: c.surfaceAlt, borderRadius: 12, padding: 14 },
    boxLabel: { color: c.muted, fontSize: 12, fontWeight: '500' },
    boxValue: { color: c.text, fontSize: 17, fontWeight: '600', marginTop: 4 },
    locBox: { backgroundColor: c.surfaceAlt, borderRadius: 12, padding: 14, marginTop: 10 },
    id: { color: c.muted, fontSize: 12, marginTop: 14, textAlign: 'center' },
    close: { marginTop: 16, backgroundColor: c.accent, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
    closeText: { color: c.onAccent, fontWeight: '600', fontSize: 15 },
  });

export default EventDetailModal;