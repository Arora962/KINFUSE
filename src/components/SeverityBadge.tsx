import React from 'react';
import { View, Text } from 'react-native';
import { severityColor } from '../theme';

interface Props {
  severity: number;
  size?: number;
}

const SeverityBadge: React.FC<Props> = ({ severity, size = 34 }) => {
  const c = severityColor(severity);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: c + '26',
        borderWidth: 2,
        borderColor: c,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ color: c, fontWeight: '800', fontSize: size * 0.42 }}>
        {severity}
      </Text>
    </View>
  );
};

export default SeverityBadge;