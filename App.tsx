// ============================================================================
// TravelBank Ultra - Main App Entry Point
// Dual-mode app (Travel + Banking) with premium UI, animations, and navigation
// ============================================================================

import React, { useEffect, useState, useCallback } from 'react';
import {
  StatusBar,
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  FadeIn,
  FadeInDown,
  ZoomIn,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { FavoritesProvider } from './src/context/FavoritesContext';
import TravelNavigator from './src/navigation/TravelNavigator';
import BankingNavigator from './src/navigation/BankingNavigator';
import { triggerHaptic, SPRING_CONFIG, SPRING_BOUNCY } from './src/utils/animations';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ============================================================================
// Mode Switcher Component - Premium toggle between Travel and Banking
// ============================================================================
interface ModeSwitcherProps {
  onToggle: () => void;
  isTravel: boolean;
  theme: any;
}

const ModeSwitcher: React.FC<ModeSwitcherProps> = React.memo(({ onToggle, isTravel, theme }) => {
  const scale = useSharedValue(1);
  const toggleX = useSharedValue(isTravel ? 0 : 1);

  useEffect(() => {
    toggleX.value = withSpring(isTravel ? 0 : 1, SPRING_BOUNCY);
  }, [isTravel]);

  const pillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: toggleX.value * (SCREEN_WIDTH * 0.5 - 28) }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(300).springify()}>
      <View style={[switcherStyles.container, {
        backgroundColor: theme.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
        borderColor: theme.dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
      }]}>
        <Animated.View style={[switcherStyles.pill, pillStyle]}>
          <LinearGradient
            colors={isTravel ? [theme.colors.gradient1Start, theme.colors.gradient1End] : [theme.colors.gradient3Start, theme.colors.gradient3End]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={switcherStyles.pillGradient}
          />
        </Animated.View>
        <Pressable
          style={switcherStyles.option}
          onPress={() => { if (!isTravel) { triggerHaptic('medium'); onToggle(); } }}
        >
          <Ionicons name="airplane" size={18} color={isTravel ? '#FFFFFF' : theme.colors.textSecondary} />
          <Text style={[switcherStyles.optionText, { color: isTravel ? '#FFFFFF' : theme.colors.textSecondary }]}>Travel</Text>
        </Pressable>
        <Pressable
          style={switcherStyles.option}
          onPress={() => { if (isTravel) { triggerHaptic('medium'); onToggle(); } }}
        >
          <Ionicons name="wallet" size={18} color={!isTravel ? '#FFFFFF' : theme.colors.textSecondary} />
          <Text style={[switcherStyles.optionText, { color: !isTravel ? '#FFFFFF' : theme.colors.textSecondary }]}>Banking</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
});

const switcherStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: Platform.OS === 'ios' ? 50 : 36,
    marginBottom: 0,
    borderRadius: 16,
    padding: 4,
    borderWidth: 1,
    position: 'relative',
    height: 48,
    overflow: 'hidden',
  },
  pill: {
    position: 'absolute',
    top: 4,
    left: 4,
    width: '50%',
    height: 40,
    borderRadius: 12,
    overflow: 'hidden',
  },
  pillGradient: {
    flex: 1,
    borderRadius: 12,
  },
  option: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    zIndex: 1,
  },
  optionText: {
    fontSize: 15,
    fontWeight: '700',
  },
});

// ============================================================================
// Splash Screen
// ============================================================================
const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const logoScale = useSharedValue(0);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    logoScale.value = withSpring(1, { damping: 8, stiffness: 120 });
    textOpacity.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.ease) });
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, []);

  const logoStyle = useAnimatedStyle(() => ({ transform: [{ scale: logoScale.value }] }));
  const textStyle = useAnimatedStyle(() => ({ opacity: textOpacity.value }));

  return (
    <LinearGradient colors={['#6C63FF', '#4A42E0', '#2D2799']} style={splashStyles.container}>
      <Animated.View style={[splashStyles.logo, logoStyle]}>
        <Ionicons name="globe" size={72} color="#FFFFFF" />
      </Animated.View>
      <Animated.View style={textStyle}>
        <Text style={splashStyles.title}>TravelBank Ultra</Text>
        <Text style={splashStyles.subtitle}>Travel & Banking, Reimagined</Text>
      </Animated.View>
      <ActivityIndicator size="large" color="rgba(255,255,255,0.7)" style={{ marginTop: 32 }} />
    </LinearGradient>
  );
};

const splashStyles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 8,
    textAlign: 'center',
  },
});

// ============================================================================
// Main App Content
// ============================================================================
const AppContent: React.FC = () => {
  const { theme, isDarkMode, appMode, toggleAppMode } = useTheme();
  const isTravel = appMode === 'travel';

  const navTheme = {
    ...(isDarkMode ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDarkMode ? DarkTheme.colors : DefaultTheme.colors),
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.text,
      border: theme.colors.border,
      primary: theme.colors.primary,
    },
  };

  return (
    <View style={[appStyles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />
      <ModeSwitcher onToggle={toggleAppMode} isTravel={isTravel} theme={theme} />
      <View style={appStyles.navigatorContainer}>
        <NavigationContainer theme={navTheme}>
          {isTravel ? <TravelNavigator /> : <BankingNavigator />}
        </NavigationContainer>
      </View>
    </View>
  );
};

const appStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  navigatorContainer: {
    flex: 1,
  },
});

// ============================================================================
// Root App with Providers
// ============================================================================
const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <FavoritesProvider>
          <AppContent />
        </FavoritesProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
};

export default App;
