import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { RoadSenseEvent } from '../types';
import SeverityBadge from './SeverityBadge';
import Icon from './Icon';
import {
  Palette,
  useTheme,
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
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const c = severityColor(event.severity, colors);

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.75} onPress={() => onPress(event)}>
      <View style={[styles.iconTile, { backgroundColor: c + '1A' }]}>
        <Icon name={classIcon(event.object_class)} size={22} color={c} />
      </View>
      <View style={styles.info}>
        <Text style={styles.title}>{classLabel(event.object_class)}</Text>
        <View style={styles.placeRow}>
          <Icon name="pin" size={12} color={colors.muted} />
          <Text style={styles.place} numberOfLines={1}>
            {event.place ?? (event.location ? 'GPS location' : 'No GPS fix')}
          </Text>
        </View>
        <Text style={styles.meta}>
          {event.distance_cm.toFixed(1)} cm · {timeAgo(event.timestamp)}
        </Text>
      </View>
      <View style={styles.right}>
        <SeverityBadge severity={event.severity} />
        <Text style={[styles.sevLabel, { color: c }]}>{severityLabel(event.severity)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: c.border,
      padding: 14,
      marginHorizontal: 16,
      marginVertical: 5,
    },
    iconTile: {
      width: 46,
      height: 46,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    info: { flex: 1, marginLeft: 12 },
    title: { color: c.text, fontSize: 15.5, fontWeight: '600', textTransform: 'capitalize' },
    placeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
    place: { color: c.muted, fontSize: 12.5, marginLeft: 4, flexShrink: 1 },
    meta: { color: c.muted, fontSize: 12, marginTop: 2 },
    right: { alignItems: 'center', marginLeft: 8 },
    sevLabel: { fontSize: 11, fontWeight: '600', marginTop: 4 },
  });

export default EventCard;