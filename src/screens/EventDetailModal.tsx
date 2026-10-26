import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { RoadSenseEvent } from '../types';
import SeverityBadge from '../components/SeverityBadge';
import {
  colors,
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

const Box: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.box}>
    <Text style={styles.boxLabel}>{label}</Text>
    <Text style={styles.boxValue}>{value}</Text>
  </View>
);

const EventDetailModal: React.FC<Props> = ({ event, onClose }) => (
  <Modal visible={!!event} transparent animationType="slide" onRequestClose={onClose}>
    <View style={styles.backdrop}>
      <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={onClose} />
      {event && (
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.head}>
            <Text style={styles.bigIcon}>{classIcon(event.object_class)}</Text>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.title}>{classLabel(event.object_class)}</Text>
              <Text style={styles.sub}>
                {event.place ?? 'Unknown place'} · {timeAgo(event.timestamp)}
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <SeverityBadge severity={event.severity} size={44} />
              <Text style={[styles.sev, { color: severityColor(event.severity) }]}>
                {severityLabel(event.severity)}
              </Text>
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

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    padding: 20,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  handle: { alignSelf: 'center', width: 44, height: 5, borderRadius: 3, backgroundColor: colors.border, marginBottom: 16 },
  head: { flexDirection: 'row', alignItems: 'center' },
  bigIcon: { fontSize: 40 },
  title: { color: colors.text, fontSize: 22, fontWeight: '800', textTransform: 'capitalize' },
  sub: { color: colors.muted, fontSize: 13, marginTop: 2 },
  sev: { fontSize: 11, fontWeight: '800', marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20 },
  box: { width: '48%', backgroundColor: colors.surfaceAlt, borderRadius: 14, padding: 14 },
  boxLabel: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  boxValue: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: 4 },
  locBox: { backgroundColor: colors.surfaceAlt, borderRadius: 14, padding: 14, marginTop: 10 },
  id: { color: colors.muted, fontSize: 12, marginTop: 14, textAlign: 'center' },
  close: { marginTop: 16, backgroundColor: colors.accent, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  closeText: { color: '#06241B', fontWeight: '800', fontSize: 15 },
});

export default EventDetailModal;