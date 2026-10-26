import React, { useState, useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
  StyleSheet,
  Animated,
} from 'react-native';
import { colors } from '../theme';

interface Props {
  onSimulate: () => Promise<void>;
}

type BtnState = 'idle' | 'loading' | 'success' | 'error';

const SimulateButton: React.FC<Props> = ({ onSimulate }) => {
  const [state, setState] = useState<BtnState>('idle');
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePress = async () => {
    if (state === 'loading') return;
    setState('loading');
    try {
      await onSimulate();
      setState('success');
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.6, duration: 250, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start(() => setState('idle'));
    } catch {
      setState('error');
      setTimeout(() => setState('idle'), 2000);
    }
  };

  const bg =
    state === 'success' ? colors.green : state === 'error' ? colors.red : colors.accent;

  return (
    <Animated.View style={{ opacity }}>
      <TouchableOpacity
        style={[styles.btn, { backgroundColor: bg }]}
        onPress={handlePress}
        activeOpacity={0.85}
        disabled={state === 'loading'}
      >
        {state === 'loading' ? (
          <ActivityIndicator color="#06241B" size="small" />
        ) : (
          <Text style={styles.icon}>
            {state === 'success' ? '✓' : state === 'error' ? '✗' : '⚡'}
          </Text>
        )}
        <Text style={styles.label}>
          {state === 'loading'
            ? 'Simulating…'
            : state === 'success'
            ? 'Event Created'
            : state === 'error'
            ? 'Failed'
            : 'Simulate Near Miss'}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    elevation: 6,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  icon: { fontSize: 18, marginRight: 8, color: '#06241B' },
  label: { color: '#06241B', fontSize: 16, fontWeight: '800' },
});

export default SimulateButton;