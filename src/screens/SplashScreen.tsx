import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, StatusBar } from 'react-native';
import { colors } from '../theme';

const SplashScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;
  const bar = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
      Animated.timing(bar, { toValue: 1, duration: 2000, useNativeDriver: false }),
    ]).start();
    const t = setTimeout(onDone, 2300);
    return () => clearTimeout(t);
  }, [fade, scale, bar, onDone]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <Animated.View style={{ alignItems: 'center', opacity: fade, transform: [{ scale }] }}>
        <View style={styles.logoOuter}>
          <View style={styles.logoInner}>
            <Text style={styles.logoText}>R</Text>
          </View>
        </View>
        <Text style={styles.title}>RoadSense AI</Text>
        <Text style={styles.tag}>Near-miss detection for safer roads</Text>
      </Animated.View>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            { width: bar.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, justifyContent: 'center', alignItems: 'center' },
  logoOuter: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: colors.accentSoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },
  logoInner: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: { fontSize: 40, fontWeight: '900', color: '#06241B' },
  title: { color: colors.text, fontSize: 30, fontWeight: '800', letterSpacing: 0.5 },
  tag: { color: colors.muted, fontSize: 14, marginTop: 6 },
  track: {
    position: 'absolute',
    bottom: 80,
    width: 160,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.surfaceAlt,
    overflow: 'hidden',
  },
  fill: { height: 4, backgroundColor: colors.accent },
});

export default SplashScreen;