import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Image, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  const logoX = useRef(new Animated.Value(-width)).current;
  const logoY = useRef(new Animated.Value(-height)).current;
  const logoRotate = useRef(new Animated.Value(-45)).current;
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;

  const driftAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoX, {
        toValue: 0,
        tension: 8,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.spring(logoY, {
        toValue: 0,
        tension: 8,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.spring(logoRotate, {
        toValue: 0,
        tension: 8,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 8,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(driftAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(driftAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(logoX, {
          toValue: width,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(logoY, {
          toValue: -height,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(logoRotate, {
          toValue: 45,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onFinish();
      });
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  const driftX = driftAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-10, 10],
  });

  const driftY = driftAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-5, 5],
  });

  const driftRotate = driftAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-5deg', '5deg'],
  });

  const logoRotateString = logoRotate.interpolate({
    inputRange: [-45, 0, 45],
    outputRange: ['-45deg', '0deg', '45deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: logoOpacity,
            transform: [
              { translateX: logoX },
              { translateY: logoY },
              { rotate: logoRotateString },
              { scale: logoScale },
              { translateX: driftX },
              { translateY: driftY },
              { rotate: driftRotate },
            ],
          },
        ]}
      >
        <Image
          source={require('../assets/images/slogo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6200ee',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  logo: {
    width: 200,
    height: 200,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 25,
  },
});

export default SplashScreen;

