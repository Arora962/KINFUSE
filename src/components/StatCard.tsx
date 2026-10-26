import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, card } from '../theme';

interface Props {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
  icon?: string;
}

const StatCard: React.FC<Props> = ({ label, value, sub, color, icon }) => (
  <View style={styles.box}>
    <Text style={styles.label}>
      {icon ? icon + '  ' : ''}
      {label}
    </Text>
    <Text style={[styles.value, color ? { color } : null]}>{value}</Text>
    {sub ? <Text style={styles.sub}>{sub}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  box: { ...card, flex: 1, padding: 14 },
  label: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  value: { color: colors.text, fontSize: 26, fontWeight: '800', marginTop: 6 },
  sub: { color: colors.muted, fontSize: 11.5, marginTop: 2 },
});

export default StatCard;