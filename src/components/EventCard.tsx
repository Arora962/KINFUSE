import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { RoadSenseEvent } from '../types';
import SeverityBadge from './SeverityBadge';

interface Props {
  event: RoadSenseEvent;
}

const timeAgo = (ts: number): string => {
  const s = Math.floor(Date.now() / 1000) - ts;
  if (s < 60) return 'just now';
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  return `${h}h ago`;
};

const EventCard: React.FC<Props> = ({ event }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => setExpanded((e) => !e)}
      activeOpacity={0.7}
    >
      <View style={styles.row}>
        <SeverityBadge severity={event.severity} />
        <View style={styles.info}>
          <Text style={styles.objectClass}>
            {event.object_class === 'none' ? 'Unknown' : event.object_class}
          </Text>
          <Text style={styles.meta}>
            {event.distance_cm.toFixed(1)} cm · {timeAgo(event.timestamp)}
          </Text>
        </View>
      </View>

      {expanded && (
        <View style={styles.details}>
          <DetailRow label="Jerk" value={`${event.jerk.toFixed(2)} m/s³`} />
          <DetailRow label="Distance" value={`${event.distance_cm.toFixed(1)} cm`} />
          {event.location ? (
            <>
              <DetailRow
                label="Location"
                value={`${event.location.lat.toFixed(4)}, ${event.location.lon.toFixed(4)}`}
              />
              <DetailRow
                label="Speed"
                value={`${event.location.speed_kmph.toFixed(1)} km/h`}
              />
            </>
          ) : (
            <DetailRow label="Location" value="No GPS fix" />
          )}
          <DetailRow label="Event ID" value={event.eventId.slice(0, 8) + '…'} />
        </View>
      )}
    </TouchableOpacity>
  );
};

const DetailRow: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <Text style={styles.detailText}>
    <Text style={styles.detailLabel}>{label}: </Text>
    {value}
  </Text>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#161B22',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  info: {
    marginLeft: 12,
    flex: 1,
  },
  objectClass: {
    color: '#E6EDF3',
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  meta: {
    color: '#8B949E',
    fontSize: 13,
    marginTop: 2,
  },
  details: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#30363D',
  },
  detailText: {
    color: '#C9D1D9',
    fontSize: 13,
    marginBottom: 4,
  },
  detailLabel: {
    color: '#8B949E',
    fontWeight: '600',
  },
});

export default EventCard;
