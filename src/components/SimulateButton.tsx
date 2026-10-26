import React, { useState, useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
  StyleSheet,
  Animated,
} from 'react-native';

interface Props {
  onSimulate: () => Promise<void>;
}

type BtnState = 'idle' | 'loading' | 'success' | 'error';

const SimulateButton: React.FC<Props> = ({ onSimulate }) => {
  const [state, setState] = useState<BtnState>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePress = async () => {
    if (state === 'loading') return;
    setState('loading');
    setErrorMsg(null);
    try {
      await onSimulate();
      setState('success');
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.5,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => setState('idle'));
    } catch (err: any) {
      setState('error');
      setErrorMsg(err?.message || 'Request failed');
      setTimeout(() => {
        setState('idle');
        setErrorMsg(null);
      }, 3000);
    }
  };

  const bgColor = () => {
    switch (state) {
      case 'loading':
        return '#1E6F9F';
      case 'success':
        return '#00CC66';
      case 'error':
        return '#FF3333';
      default:
        return '#238636';
    }
  };

  return (
    <View style={styles.wrapper}>
      <Animated.View style={{ opacity }}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: bgColor() }]}
          onPress={handlePress}
          activeOpacity={0.8}
          disabled={state === 'loading'}
        >
          {state === 'loading' ? (
            <ActivityIndicator color="#fff" size="small" />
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
      {state === 'error' && errorMsg && (
        <Text style={styles.err}>{errorMsg}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 28,
    minWidth: 240,
    elevation: 6,
    shadowColor: '#238636',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  icon: {
    fontSize: 18,
    marginRight: 8,
    color: '#FFFFFF',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  err: {
    color: '#FF6B6B',
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
});

export default SimulateButton;
