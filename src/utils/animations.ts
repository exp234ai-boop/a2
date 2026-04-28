
import { useCallback } from 'react';
import {
  useSharedValue, useAnimatedStyle, withSpring, withTiming, withSequence,
  withDelay, interpolate, Extrapolation, Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export const SPRING_CONFIG = { damping: 15, stiffness: 150, mass: 0.5 };
export const SPRING_BOUNCY = { damping: 8, stiffness: 200, mass: 0.3 };
export const SPRING_GENTLE = { damping: 20, stiffness: 100, mass: 0.8 };
export const TIMING_FAST = { duration: 200, easing: Easing.bezier(0.25, 0.1, 0.25, 1) };
export const TIMING_NORMAL = { duration: 300, easing: Easing.bezier(0.25, 0.1, 0.25, 1) };
export const TIMING_SLOW = { duration: 500, easing: Easing.bezier(0.25, 0.1, 0.25, 1) };

export const triggerHaptic = (type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error' = 'light') => {
  switch (type) {
    case 'light': Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); break;
    case 'medium': Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); break;
    case 'heavy': Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); break;
    case 'success': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); break;
    case 'warning': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); break;
    case 'error': Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); break;
  }
};

export const usePressAnimation = () => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const onPressIn = useCallback(() => { scale.value = withSpring(0.96, SPRING_BOUNCY); opacity.value = withTiming(0.9, TIMING_FAST); }, []);
  const onPressOut = useCallback(() => { scale.value = withSpring(1, SPRING_CONFIG); opacity.value = withTiming(1, TIMING_FAST); }, []);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }], opacity: opacity.value }));
  return { animatedStyle, onPressIn, onPressOut };
};
