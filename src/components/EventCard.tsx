import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { RoadSenseEvent } from '../types';
import SeverityBadge from './SeverityBadge';
import {
  colors,
  severityColor,
  severityLabel,
  classIcon,
  classLabel,
  timeAgo,
} from '../theme';

interface Props {
  event: RoadSenseEvent;
  onPress: (e: RoadSenseEvent) => void;
}

const EventCard: React.FC<Props> = ({ event, onPress }) => {
  const c = severityColor(event.severity);
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={() => onPress(event)}
    >
      <View style={[styles.iconTile, { backgroundColor: c + '1F' }]}>
        <Text style={styles.icon}>{classIcon(event.object_class)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.title}>{classLabel(event.object_class)}</Text>
        <Text style={styles.place} numberOfLines={1}>
          📍 {event.place ?? (event.location ? 'GPS location' : 'No GPS fix')}
        </Text>
        <Text style={styles.meta}>
          {event.distance_cm.toFixed(1)} cm · {timeAgo(event.timestamp)}
        </Text>
      </View>
      <View style={styles.right}>
        <SeverityBadge severity={event.severity} />
        <Text style={[styles.sevLabel, { color: c }]}>
          {severityLabel(event.severity)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 5,
  },
  iconTile: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: { fontSize: 24 },
  info: { flex: 1, marginLeft: 12 },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  place: { color: colors.muted, fontSize: 12.5, marginTop: 2 },
  meta: { color: colors.muted, fontSize: 12, marginTop: 2 },
  right: { alignItems: 'center', marginLeft: 8 },
  sevLabel: { fontSize: 11, fontWeight: '700', marginTop: 4 },
});

export default EventCard;