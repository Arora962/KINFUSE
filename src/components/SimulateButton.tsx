import React, { useState, useRef, useMemo } from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
  StyleSheet,
  Animated,
} from 'react-native';
import Icon from './Icon';
import { Palette, useTheme } from '../theme';

interface Props {
  onSimulate: () => Promise<void>;
}

type BtnState = 'idle' | 'loading' | 'success' | 'error';

const SimulateButton: React.FC<Props> = ({ onSimulate }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [state, setState] = useState<BtnState>('idle');
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePress = async () => {
    if (state === 'loading') return;
    setState('loading');
    try {
      await onSimulate();
      setState('success');
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.7, duration: 250, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start(() => setState('idle'));
    } catch {
      setState('error');
      setTimeout(() => setState('idle'), 2000);
    }
  };

  const bg =
    state === 'success' ? colors.green : state === 'error' ? colors.red : colors.accent;
  const fg = state === 'success' || state === 'error' ? '#FFFFFF' : colors.onAccent;

  return (
    <Animated.View style={{ opacity }}>
      <TouchableOpacity
        style={[styles.btn, { backgroundColor: bg }]}
        onPress={handlePress}
        activeOpacity={0.85}
        disabled={state === 'loading'}
      >
        <View style={styles.iconBox}>
          {state === 'loading' ? (
            <ActivityIndicator color={fg} size="small" />
          ) : (
            <Icon
              name={state === 'success' ? 'check' : state === 'error' ? 'close' : 'zap'}
              size={18}
              color={fg}
            />
          )}
        </View>
        <Text style={[styles.label, { color: fg }]}>
          {state === 'loading'
            ? 'Simulating…'
            : state === 'success'
            ? 'Event created'
            : state === 'error'
            ? 'Failed'
            : 'Simulate near miss'}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const makeStyles = (_c: Palette) =>
  StyleSheet.create({
    btn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 15,
      borderRadius: 12,
    },
    iconBox: { marginRight: 8, width: 20, alignItems: 'center' },
    label: { fontSize: 15.5, fontWeight: '600' },
  });

export default SimulateButton;