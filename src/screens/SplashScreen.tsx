import React, {
  useEffect,
  useRef,
  useMemo,
} from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  StatusBar,
} from 'react-native';

import { Palette, useTheme } from '../theme';

const SplashScreen: React.FC<{
  onDone: () => void;
}> = ({ onDone }) => {
  const { colors } = useTheme();

  const styles = useMemo(
    () => makeStyles(colors),
    [colors],
  );

  const fade = useRef(
    new Animated.Value(0),
  ).current;

  const bar = useRef(
    new Animated.Value(0),
  ).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(bar, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false,
      }),
    ]).start();

    const timer = setTimeout(onDone, 2300);

    return () => clearTimeout(timer);
  }, [fade, bar, onDone]);

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0B1726"
      />

      <Animated.View
        style={[
          styles.content,
          { opacity: fade },
        ]}
      >
        <Image
          source={require('../assets/kinfuse-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>
          KINFUSE
        </Text>

        <Text style={styles.tag}>
          Intelligent Edge Safety
        </Text>

        <Text style={styles.description}>
          Detect · Corroborate · Protect
        </Text>
      </Animated.View>

      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: bar.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>
    </View>
  );
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: '#0B1726',
      justifyContent: 'center',
      alignItems: 'center',
    },

    content: {
      alignItems: 'center',
      paddingHorizontal: 24,
    },

    logo: {
      width: 220,
      height: 220,
      borderRadius: 36,
      marginBottom: 26,
    },

    title: {
      color: '#EAF3FC',
      fontSize: 32,
      fontWeight: '800',
      letterSpacing: 3,
    },

    tag: {
      color: '#60D9FF',
      fontSize: 16,
      fontWeight: '600',
      marginTop: 8,
    },

    description: {
      color: '#9BAFC5',
      fontSize: 13,
      marginTop: 8,
      letterSpacing: 0.8,
    },

    track: {
      position: 'absolute',
      bottom: 80,
      width: 160,
      height: 4,
      borderRadius: 2,
      backgroundColor: '#28435C',
      overflow: 'hidden',
    },

    fill: {
      height: 4,
      backgroundColor: c.brandWarm,
    },
  });

export default SplashScreen;
