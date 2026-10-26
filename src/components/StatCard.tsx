import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon, { IconName } from './Icon';
import { Palette, useTheme, cardStyle } from '../theme';

interface Props {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
  icon?: IconName;
}

const StatCard: React.FC<Props> = ({ label, value, sub, color, icon }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <View style={styles.box}>
      <View style={styles.labelRow}>
        {icon ? <Icon name={icon} size={14} color={colors.muted} /> : null}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={[styles.value, color ? { color } : null]}>{value}</Text>
      {sub ? <Text style={styles.sub}>{sub}</Text> : null}
    </View>
  );
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    box: { ...cardStyle(c), flex: 1, padding: 14 },
    labelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    label: { color: c.muted, fontSize: 12, fontWeight: '500' },
    value: { color: c.text, fontSize: 24, fontWeight: '700', marginTop: 8 },
    sub: { color: c.muted, fontSize: 11.5, marginTop: 2 },
  });

export default StatCard;