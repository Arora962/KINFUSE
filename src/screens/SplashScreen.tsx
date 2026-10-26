import React, { useEffect, useRef, useMemo } from 'react';
import { View, Text, StyleSheet, Animated, StatusBar } from 'react-native';
import Icon from '../components/Icon';
import { Palette, useTheme } from '../theme';

const SplashScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const fade = useRef(new Animated.Value(0)).current;
  const bar = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(bar, { toValue: 1, duration: 2000, useNativeDriver: false }),
    ]).start();
    const t = setTimeout(onDone, 2300);
    return () => clearTimeout(t);
  }, [fade, bar, onDone]);

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.bg}
      />
      <Animated.View style={{ alignItems: 'center', opacity: fade }}>
        <View style={styles.logo}>
          <Icon name="navigation" size={34} color={colors.onAccent} />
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

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: c.bg, justifyContent: 'center', alignItems: 'center' },
    logo: {
      width: 76,
      height: 76,
      borderRadius: 20,
      backgroundColor: c.accent,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 20,
    },
    title: { color: c.text, fontSize: 28, fontWeight: '700' },
    tag: { color: c.muted, fontSize: 14, marginTop: 6 },
    track: {
      position: 'absolute',
      bottom: 80,
      width: 140,
      height: 3,
      borderRadius: 2,
      backgroundColor: c.border,
      overflow: 'hidden',
    },
    fill: { height: 3, backgroundColor: c.accent },
  });

export default SplashScreen;