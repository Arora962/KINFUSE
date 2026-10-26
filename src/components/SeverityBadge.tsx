import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  severity: number;
}

const severityColor = (s: number): string => {
  if (s <= 2) return '#00CC66';
  if (s === 3) return '#FFA500';
  return '#FF3333';
};

const SeverityBadge: React.FC<Props> = ({ severity }) => (
  <View style={[styles.badge, { backgroundColor: severityColor(severity) }]}>
    <Text style={styles.text}>{severity}</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default SeverityBadge;
