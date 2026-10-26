import React from 'react';
import { View, Text } from 'react-native';
import { severityColor, useTheme } from '../theme';

interface Props {
  severity: number;
  size?: number;
}

const SeverityBadge: React.FC<Props> = ({ severity, size = 34 }) => {
  const { colors } = useTheme();
  const c = severityColor(severity, colors);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: c + '1F',
        borderWidth: 1.5,
        borderColor: c,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ color: c, fontWeight: '700', fontSize: size * 0.42 }}>{severity}</Text>
    </View>
  );
};

export default SeverityBadge;