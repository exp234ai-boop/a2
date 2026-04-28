// ============================================================================
// TravelBank Ultra - Historical Returns
// Charts, XIRR & goal progress
// Premium UI with glassmorphism, neumorphism, micro-animations, haptic feedback
// Deep navigation with every item clickable, opening detailed screens
// ============================================================================

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  FlatList,
  Pressable,
  TextInput,
  Dimensions,
  Platform,
  ActivityIndicator,
  RefreshControl,
  Image,
  Switch,
  Alert,
  Share,
  Linking,
  SectionList,
  KeyboardAvoidingView,
  Modal,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  withSequence,
  withRepeat,
  interpolate,
  interpolateColor,
  Extrapolation,
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeInLeft,
  FadeInRight,
  FadeOut,
  SlideInDown,
  SlideInRight,
  SlideInLeft,
  ZoomIn,
  Layout,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../context/ThemeContext';
import { useFavorites } from '../../context/FavoritesContext';
import { triggerHaptic, SPRING_CONFIG, SPRING_BOUNCY, TIMING_FAST, TIMING_NORMAL } from '../../utils/animations';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// ============================================================================
// Mock Data - Historical Returns
// ============================================================================
interface PortfolioReturnsScreenItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  gradient: string[];
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  badge: string;
  tags: string[];
  image: string;
  available: boolean;
  discount: number;
  features: string[];
  timestamp: string;
  category: string;
  status: string;
  extra1: string;
  extra2: string;
  extra3: string;
}

const MOCK_DATA: PortfolioReturnsScreenItem[] = [
    {
      id: 'portfolioreturnsscreen-item-1',
      title: 'SBI Fixed Deposit',
      subtitle: '7.1% p.a. • Min ₹1,000 • Tax Saver Available',
      description: 'Premium quality experience with top-rated features and exceptional service. Explore detailed information, reviews, and booking options for the best deals available.',
      icon: 'lock-closed',
      color: '#6C63FF',
      gradient: ['#6C63FF', '#4A42E0'],
      price: 710,
      originalPrice: 1500,
      rating: 4.0,
      reviewCount: 100,
      badge: 'Popular',
      tags: ['FD', 'SBI', 'Tax Saver'],
      image: '',
      available: false,
      discount: 5,
      features: ['Quarterly Compound', 'Premature Exit', 'Loan Against'],
      timestamp: '2025-01-01',
      category: 'fd',
      status: 'active',
      extra1: 'Rate: 7.1% p.a.',
      extra2: 'Min: ₹1,000',
      extra3: 'Senior: +0.5%',
    },
    {
      id: 'portfolioreturnsscreen-item-2',
      title: 'HDFC Bank FD',
      subtitle: '7.25% p.a. • Min ₹5,000 • Sweep-in Available',
      description: 'Premium quality experience with top-rated features and exceptional service. Explore detailed information, reviews, and booking options for the best deals available.',
      icon: 'lock-closed',
      color: '#FF6584',
      gradient: ['#FF6584', '#E04565'],
      price: 725,
      originalPrice: 2000,
      rating: 4.1,
      reviewCount: 147,
      badge: 'High Rate',
      tags: ['FD', 'HDFC', 'Sweep-in'],
      image: '',
      available: true,
      discount: 6,
      features: ['High Returns', 'Sweep-in', 'Online Booking'],
      timestamp: '2025-02-02',
      category: 'fd',
      status: 'pending',
      extra1: 'Rate: 7.25% p.a.',
      extra2: 'Min: ₹5,000',
      extra3: 'Senior: +0.5%',
    },
    {
      id: 'portfolioreturnsscreen-item-3',
      title: 'SBI Bluechip Fund',
      subtitle: 'Large Cap • NAV ₹78.45 • ⭐⭐⭐⭐',
      description: 'Premium quality experience with top-rated features and exceptional service. Explore detailed information, reviews, and booking options for the best deals available.',
      icon: 'trending-up',
      color: '#00D9A6',
      gradient: ['#00D9A6', '#059669'],
      price: 7845,
      originalPrice: 2500,
      rating: 4.2,
      reviewCount: 194,
      badge: '4-Star',
      tags: ['Mutual Fund', 'Large Cap', 'SIP'],
      image: '',
      available: true,
      discount: 7,
      features: ['SIP from ₹500', '1Y: 15.2%', '3Y: 12.8%'],
      timestamp: '2025-03-03',
      category: 'mutual-fund',
      status: 'completed',
      extra1: 'NAV: ₹78.45',
      extra2: '1Y Return: 15.2%',
      extra3: 'AUM: ₹35,000 Cr',
    },
    {
      id: 'portfolioreturnsscreen-item-4',
      title: 'HDFC Mid-Cap Fund',
      subtitle: 'Mid Cap • NAV ₹156.32 • ⭐⭐⭐⭐⭐',
      description: 'Premium quality experience with top-rated features and exceptional service. Explore detailed information, reviews, and booking options for the best deals available.',
      icon: 'trending-up',
      color: '#F59E0B',
      gradient: ['#F59E0B', '#D97706'],
      price: 15632,
      originalPrice: 3000,
      rating: 4.3,
      reviewCount: 241,
      badge: '5-Star',
      tags: ['Mutual Fund', 'Mid Cap', 'High Return'],
      image: '',
      available: true,
      discount: 8,
      features: ['SIP from ₹500', '1Y: 22.5%', '3Y: 18.4%'],
      timestamp: '2025-04-04',
      category: 'mutual-fund',
      status: 'cancelled',
      extra1: 'NAV: ₹156.32',
      extra2: '1Y Return: 22.5%',
      extra3: 'AUM: ₹28,000 Cr',
    },
    {
      id: 'portfolioreturnsscreen-item-5',
      title: 'Digital Gold (24K)',
      subtitle: '₹6,245/gram • +0.72% today • SafeGold',
      description: 'Premium quality experience with top-rated features and exceptional service. Explore detailed information, reviews, and booking options for the best deals available.',
      icon: 'diamond',
      color: '#F59E0B',
      gradient: ['#F59E0B', '#2563EB'],
      price: 6245,
      originalPrice: 3500,
      rating: 4.4,
      reviewCount: 288,
      badge: 'Gold',
      tags: ['Gold', 'Digital', '24K'],
      image: '',
      available: true,
      discount: 9,
      features: ['Buy from ₹1', 'Physical Delivery', 'Insured'],
      timestamp: '2025-05-05',
      category: 'gold',
      status: 'active',
      extra1: 'Price: ₹6,245/g',
      extra2: 'Change: +0.72%',
      extra3: 'Purity: 99.9%',
    },
    {
      id: 'portfolioreturnsscreen-item-6',
      title: 'Sovereign Gold Bond',
      subtitle: 'RBI Backed • 2.5% Interest • Tax Free',
      description: 'Premium quality experience with top-rated features and exceptional service. Explore detailed information, reviews, and booking options for the best deals available.',
      icon: 'ribbon',
      color: '#3B82F6',
      gradient: ['#3B82F6', '#DC2626'],
      price: 6050,
      originalPrice: 4000,
      rating: 4.5,
      reviewCount: 335,
      badge: 'Govt. Backed',
      tags: ['Gold', 'SGB', 'Tax Free'],
      image: '',
      available: false,
      discount: 10,
      features: ['2.5% Annual Interest', 'Tax Free', 'Tradeable'],
      timestamp: '2025-06-06',
      category: 'gold',
      status: 'pending',
      extra1: 'Price: ₹6,050/g',
      extra2: 'Interest: 2.5%',
      extra3: 'Tenure: 8 years',
    },
    {
      id: 'portfolioreturnsscreen-item-7',
      title: 'Axis ELSS Tax Saver',
      subtitle: 'ELSS • NAV ₹89.67 • Tax Saving u/s 80C',
      description: 'Premium quality experience with top-rated features and exceptional service. Explore detailed information, reviews, and booking options for the best deals available.',
      icon: 'shield-checkmark',
      color: '#8B5CF6',
      gradient: ['#8B5CF6', '#7C3AED'],
      price: 8967,
      originalPrice: 4500,
      rating: 4.6,
      reviewCount: 382,
      badge: 'Tax Saver',
      tags: ['ELSS', 'Tax Saving', '80C'],
      image: '',
      available: true,
      discount: 11,
      features: ['3Y Lock-in', 'Tax Deduction', 'SIP from ₹500'],
      timestamp: '2025-07-07',
      category: 'mutual-fund',
      status: 'completed',
      extra1: 'NAV: ₹89.67',
      extra2: '1Y Return: 18.6%',
      extra3: 'Lock-in: 3 years',
    },
    {
      id: 'portfolioreturnsscreen-item-8',
      title: 'My Portfolio',
      subtitle: 'Total: ₹12,56,789 • Returns: +19.69% • XIRR: 22.5%',
      description: 'Premium quality experience with top-rated features and exceptional service. Explore detailed information, reviews, and booking options for the best deals available.',
      icon: 'pie-chart',
      color: '#EC4899',
      gradient: ['#EC4899', '#DB2777'],
      price: 1256789,
      originalPrice: 1050000,
      rating: 4.7,
      reviewCount: 429,
      badge: 'Growing',
      tags: ['Portfolio', 'Diversified', 'Growing'],
      image: '',
      available: true,
      discount: 12,
      features: ['6 Investments', 'Auto-rebalance', 'Goal Track'],
      timestamp: '2025-08-08',
      category: 'portfolio',
      status: 'cancelled',
      extra1: 'Invested: ₹10,50,000',
      extra2: 'Returns: ₹2,06,789',
      extra3: 'XIRR: 22.5%',
    }
];

const FILTER_CHIPS = ['fd', 'mutual-fund', 'gold', 'portfolio'];
const SORT_OPTIONS = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Rating', 'Most Popular', 'Newest First'];

// ============================================================================
// Sub-Components
// ============================================================================

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: string;
  color: string;
  index: number;
  theme: any;
  onPress: () => void;
}

const StatsCard: React.FC<StatsCardProps> = React.memo(({ label, value, icon, color, index, theme, onPress }) => {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View entering={FadeInDown.delay(index * 100).springify()} style={{ flex: 1 }}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.95, SPRING_BOUNCY); triggerHaptic('light'); }}
        onPressOut={() => { scale.value = withSpring(1, SPRING_CONFIG); }}
        onPress={onPress}
      >
        <Animated.View style={[animStyle, statsStyles.card, { backgroundColor: theme.colors.card, ...theme.shadows.md }]}>
          <View style={[statsStyles.iconContainer, { backgroundColor: color + '20' }]}>
            <Ionicons name={icon as any} size={22} color={color} />
          </View>
          <Text style={[statsStyles.value, { color: theme.colors.text }]}>{value}</Text>
          <Text style={[statsStyles.label, { color: theme.colors.textSecondary }]}>{label}</Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
});

const statsStyles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  value: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});

// ============================================================================
// Premium List Item Component
// ============================================================================
interface PremiumListItemProps {
  item: PortfolioReturnsScreenItem;
  index: number;
  theme: any;
  onPress: () => void;
  isFav: boolean;
  onToggleFav: () => void;
}

const PremiumListItem: React.FC<PremiumListItemProps> = React.memo(({
  item, index, theme, onPress, isFav, onToggleFav,
}) => {
  const scale = useSharedValue(1);
  const heartScale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }], opacity: interpolate(scale.value, [0.95, 1], [0.95, 1]) }));
  const heartAnimStyle = useAnimatedStyle(() => ({ transform: [{ scale: heartScale.value }] }));

  const handleFavPress = useCallback(() => {
    heartScale.value = withSequence(withSpring(1.4, SPRING_BOUNCY), withSpring(1, SPRING_CONFIG));
    triggerHaptic('medium');
    onToggleFav();
  }, [onToggleFav]);

  return (
    <Animated.View entering={FadeInDown.delay(index * 60).springify().damping(14)} layout={Layout.springify()}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.97, SPRING_BOUNCY); triggerHaptic('light'); }}
        onPressOut={() => { scale.value = withSpring(1, SPRING_CONFIG); }}
        onPress={onPress}
      >
        <Animated.View style={[animStyle, listStyles.container, { backgroundColor: theme.colors.card, ...theme.shadows.md, borderColor: theme.colors.borderLight, borderWidth: 1 }]}>
          {/* Badge */}
          {item.badge && (
            <View style={[listStyles.badge, { backgroundColor: item.color }]}>
              <Text style={listStyles.badgeText}>{item.badge}</Text>
            </View>
          )}

          {/* Top Row - Icon, Title, Favorite */}
          <View style={listStyles.topRow}>
            <LinearGradient colors={item.gradient} style={listStyles.iconGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <Ionicons name={item.icon as any} size={24} color="#FFFFFF" />
            </LinearGradient>
            <View style={listStyles.titleContainer}>
              <Text style={[listStyles.title, { color: theme.colors.text }]} numberOfLines={1}>{item.title}</Text>
              <Text style={[listStyles.subtitle, { color: theme.colors.textSecondary }]} numberOfLines={1}>{item.subtitle}</Text>
            </View>
            <Pressable onPress={handleFavPress} hitSlop={12}>
              <Animated.View style={heartAnimStyle}>
                <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={24} color={isFav ? '#EF4444' : theme.colors.textTertiary} />
              </Animated.View>
            </Pressable>
          </View>

          {/* Description */}
          <Text style={[listStyles.description, { color: theme.colors.textSecondary }]} numberOfLines={2}>{item.description}</Text>

          {/* Tags */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={listStyles.tagsScroll}>
            {item.tags.map((tag, ti) => (
              <View key={ti} style={[listStyles.tag, { backgroundColor: item.color + '15', borderColor: item.color + '30' }]}>
                <Text style={[listStyles.tagText, { color: item.color }]}>{tag}</Text>
              </View>
            ))}
            {item.features.map((feat, fi) => (
              <View key={'f'+fi} style={[listStyles.tag, { backgroundColor: theme.colors.chipBg }]}>
                <Text style={[listStyles.tagText, { color: theme.colors.chipText }]}>{feat}</Text>
              </View>
            ))}
          </ScrollView>

          {/* Bottom Row - Price, Rating, Status, Arrow */}
          <View style={listStyles.bottomRow}>
            <View style={listStyles.priceContainer}>
              <Text style={[listStyles.price, { color: theme.colors.text }]}>₹{item.price.toLocaleString()}</Text>
              {item.originalPrice > item.price && (
                <Text style={[listStyles.originalPrice, { color: theme.colors.textTertiary }]}>₹{item.originalPrice.toLocaleString()}</Text>
              )}
              {item.discount > 0 && (
                <View style={[listStyles.discountBadge, { backgroundColor: theme.colors.successLight }]}>
                  <Text style={[listStyles.discountText, { color: theme.colors.success }]}>{item.discount}% OFF</Text>
                </View>
              )}
            </View>
            <View style={listStyles.ratingRow}>
              <Ionicons name="star" size={14} color="#F59E0B" />
              <Text style={[listStyles.ratingText, { color: theme.colors.text }]}>{item.rating}</Text>
              <Text style={[listStyles.reviewCount, { color: theme.colors.textTertiary }]}>({item.reviewCount})</Text>
            </View>
            <View style={[listStyles.statusBadge, {
              backgroundColor: item.status === 'active' ? theme.colors.successLight
                : item.status === 'completed' ? theme.colors.infoLight
                : item.status === 'cancelled' ? theme.colors.errorLight
                : theme.colors.warningLight
            }]}>
              <Text style={[listStyles.statusText, {
                color: item.status === 'active' ? theme.colors.success
                  : item.status === 'completed' ? theme.colors.info
                  : item.status === 'cancelled' ? theme.colors.error
                  : theme.colors.warning
              }]}>{item.status}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textTertiary} />
          </View>

          {/* Features Row */}
          <View style={listStyles.featuresRow}>
            {item.features.slice(0, 3).map((feat, fi) => (
              <View key={fi} style={listStyles.featureItem}>
                <Ionicons name="checkmark-circle" size={14} color={theme.colors.success} />
                <Text style={[listStyles.featureText, { color: theme.colors.textSecondary }]}>{feat}</Text>
              </View>
            ))}
          </View>

          {/* Action Buttons Row */}
          <View style={listStyles.actionRow}>
            <Pressable
              style={[listStyles.actionButton, { backgroundColor: theme.colors.chipBg }]}
              onPress={() => { triggerHaptic('light'); Alert.alert('Share', 'Sharing ' + item.title); }}
            >
              <Ionicons name="share-outline" size={16} color={theme.colors.textSecondary} />
              <Text style={[listStyles.actionText, { color: theme.colors.textSecondary }]}>Share</Text>
            </Pressable>
            <Pressable
              style={[listStyles.actionButton, { backgroundColor: theme.colors.chipBg }]}
              onPress={() => { triggerHaptic('light'); Alert.alert('Compare', 'Compare feature coming soon'); }}
            >
              <Ionicons name="git-compare-outline" size={16} color={theme.colors.textSecondary} />
              <Text style={[listStyles.actionText, { color: theme.colors.textSecondary }]}>Compare</Text>
            </Pressable>
            <Pressable
              style={[listStyles.actionButton, { backgroundColor: item.color + '15' }]}
              onPress={onPress}
            >
              <Ionicons name="arrow-forward" size={16} color={item.color} />
              <Text style={[listStyles.actionText, { color: item.color }]}>Details</Text>
            </Pressable>
          </View>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
});

const listStyles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    marginHorizontal: 2,
    overflow: 'hidden',
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 10,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 14,
  },
  iconGradient: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '400',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  tagsScroll: {
    marginBottom: 12,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    flexWrap: 'wrap',
    gap: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  discountText: {
    fontSize: 11,
    fontWeight: '700',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '700',
  },
  reviewCount: {
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  featuresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 14,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featureText: {
    fontSize: 12,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
    paddingTop: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
  },
});

// ============================================================================
// Horizontal Showcase Card
// ============================================================================
interface ShowcaseCardProps {
  item: PortfolioReturnsScreenItem;
  index: number;
  theme: any;
  onPress: () => void;
}

const ShowcaseCard: React.FC<ShowcaseCardProps> = React.memo(({ item, index, theme, onPress }) => {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View entering={FadeInRight.delay(index * 80).springify()}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.95, SPRING_BOUNCY); triggerHaptic('light'); }}
        onPressOut={() => { scale.value = withSpring(1, SPRING_CONFIG); }}
        onPress={onPress}
      >
        <Animated.View style={[animStyle, showcaseStyles.card, { ...theme.shadows.lg }]}>
          <LinearGradient colors={item.gradient} style={showcaseStyles.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
            {/* Top badges */}
            <View style={showcaseStyles.topBadges}>
              <View style={showcaseStyles.ratingBadge}>
                <Ionicons name="star" size={12} color="#F59E0B" />
                <Text style={showcaseStyles.ratingBadgeText}>{item.rating}</Text>
              </View>
              {item.discount > 0 && (
                <View style={showcaseStyles.discountBadge}>
                  <Text style={showcaseStyles.discountBadgeText}>{item.discount}% OFF</Text>
                </View>
              )}
            </View>

            {/* Icon */}
            <View style={showcaseStyles.iconContainer}>
              <Ionicons name={item.icon as any} size={32} color="rgba(255,255,255,0.9)" />
            </View>

            {/* Content */}
            <Text style={showcaseStyles.cardTitle} numberOfLines={2}>{item.title}</Text>
            <Text style={showcaseStyles.cardSubtitle} numberOfLines={1}>{item.subtitle}</Text>

            {/* Bottom */}
            <View style={showcaseStyles.cardBottom}>
              <View>
                <Text style={showcaseStyles.cardPrice}>₹{item.price.toLocaleString()}</Text>
                {item.originalPrice > item.price && (
                  <Text style={showcaseStyles.cardOldPrice}>₹{item.originalPrice.toLocaleString()}</Text>
                )}
              </View>
              <View style={showcaseStyles.cardArrow}>
                <Ionicons name="arrow-forward" size={18} color="rgba(255,255,255,0.9)" />
              </View>
            </View>

            {/* Glass overlay */}
            <View style={showcaseStyles.glassOverlay} />
          </LinearGradient>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
});

const showcaseStyles = StyleSheet.create({
  card: {
    width: 200,
    height: 260,
    borderRadius: 24,
    marginRight: 14,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    padding: 18,
    justifyContent: 'space-between',
  },
  topBadges: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 3,
  },
  ratingBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  discountBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  discountBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  cardSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  cardOldPrice: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    textDecorationLine: 'line-through',
    marginTop: 1,
  },
  cardArrow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassOverlay: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
});

// ============================================================================
// Quick Action Tile
// ============================================================================
interface QuickActionProps {
  title: string;
  icon: string;
  color: string;
  theme: any;
  onPress: () => void;
  index: number;
}

const QuickAction: React.FC<QuickActionProps> = React.memo(({ title, icon, color, theme, onPress, index }) => {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View entering={ZoomIn.delay(index * 60).springify()} style={{ width: (SCREEN_WIDTH - 64) / 4 }}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.9, SPRING_BOUNCY); triggerHaptic('light'); }}
        onPressOut={() => { scale.value = withSpring(1, SPRING_CONFIG); }}
        onPress={onPress}
      >
        <Animated.View style={[animStyle, quickStyles.container]}>
          <View style={[quickStyles.iconBg, { backgroundColor: color + '15' }]}>
            <Ionicons name={icon as any} size={24} color={color} />
          </View>
          <Text style={[quickStyles.label, { color: theme.colors.text }]} numberOfLines={2}>{title}</Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
});

const quickStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconBg: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});

// ============================================================================
// Glassmorphism Info Card
// ============================================================================
interface GlassInfoCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  color: string;
  theme: any;
  onPress: () => void;
  index: number;
}

const GlassInfoCard: React.FC<GlassInfoCardProps> = React.memo(({ title, value, subtitle, icon, color, theme, onPress, index }) => {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View entering={FadeInUp.delay(index * 80).springify()} style={{ flex: 1 }}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.95, SPRING_BOUNCY); triggerHaptic('light'); }}
        onPressOut={() => { scale.value = withSpring(1, SPRING_CONFIG); }}
        onPress={onPress}
      >
        <Animated.View style={[animStyle, glassStyles.card, {
          backgroundColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.8)',
          borderColor: theme.dark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.5)',
          ...theme.shadows.sm,
        }]}>
          <View style={[glassStyles.iconContainer, { backgroundColor: color + '20' }]}>
            <Ionicons name={icon as any} size={20} color={color} />
          </View>
          <Text style={[glassStyles.title, { color: theme.colors.textSecondary }]}>{title}</Text>
          <Text style={[glassStyles.value, { color: theme.colors.text }]}>{value}</Text>
          <Text style={[glassStyles.subtitle, { color: theme.colors.textTertiary }]}>{subtitle}</Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
});

const glassStyles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 4,
    borderWidth: 1,
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  value: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 11,
    fontWeight: '400',
  },
});

// ============================================================================
// Neumorphism Toggle
// ============================================================================
interface NeuToggleProps {
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
  theme: any;
}

const NeuToggle: React.FC<NeuToggleProps> = React.memo(({ options, selected, onSelect, theme }) => {
  return (
    <View style={[neuStyles.container, { backgroundColor: theme.colors.neuBgLight }]}>
      {options.map((opt, idx) => {
        const isSelected = idx === selected;
        return (
          <Pressable
            key={idx}
            style={[
              neuStyles.option,
              isSelected && [neuStyles.selectedOption, { backgroundColor: theme.colors.card, ...theme.shadows.md }],
            ]}
            onPress={() => { triggerHaptic('light'); onSelect(idx); }}
          >
            <Text style={[neuStyles.optionText, { color: isSelected ? theme.colors.primary : theme.colors.textSecondary }]}>
              {opt}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
});

const neuStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    marginBottom: 16,
  },
  option: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 11,
  },
  selectedOption: {},
  optionText: {
    fontSize: 14,
    fontWeight: '600',
  },
});

// ============================================================================
// Promotional Banner
// ============================================================================
interface PromoBannerProps {
  theme: any;
  onPress: () => void;
}

const PromoBanner: React.FC<PromoBannerProps> = React.memo(({ theme, onPress }) => {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View entering={FadeInDown.delay(200).springify()}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.97, SPRING_BOUNCY); triggerHaptic('light'); }}
        onPressOut={() => { scale.value = withSpring(1, SPRING_CONFIG); }}
        onPress={onPress}
      >
        <Animated.View style={[animStyle, promoStyles.container, { ...theme.shadows.lg }]}>
          <LinearGradient
            colors={[theme.colors.gradient2Start, theme.colors.gradient2End]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={promoStyles.gradient}
          >
            <View style={promoStyles.content}>
              <View style={promoStyles.textContainer}>
                <Text style={promoStyles.title}>🎉 Special Offer!</Text>
                <Text style={promoStyles.subtitle}>Get up to 40% off on your first booking. Limited time offer!</Text>
                <View style={promoStyles.ctaButton}>
                  <Text style={promoStyles.ctaText}>Claim Now →</Text>
                </View>
              </View>
              <View style={promoStyles.iconContainer}>
                <Ionicons name="gift" size={48} color="rgba(255,255,255,0.3)" />
              </View>
            </View>
            {/* Decorative circles */}
            <View style={[promoStyles.circle, promoStyles.circle1]} />
            <View style={[promoStyles.circle, promoStyles.circle2]} />
          </LinearGradient>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
});

const promoStyles = StyleSheet.create({
  container: {
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 20,
  },
  gradient: {
    padding: 20,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 20,
    marginBottom: 14,
  },
  ctaButton: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    position: 'absolute',
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  circle1: {
    width: 120,
    height: 120,
    top: -30,
    right: -20,
  },
  circle2: {
    width: 80,
    height: 80,
    bottom: -20,
    left: 40,
  },
});

// ============================================================================
// Main Screen Component
// ============================================================================
const PortfolioReturnsScreen: React.FC<any> = ({ navigation, route }) => {
  const { theme, isDarkMode, toggleTheme, appMode } = useTheme();
  const { favorites, toggleFavorite, isFavorite, addToRecentViews, addToHistory } = useFavorites();
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState(0);
  const [sortIndex, setSortIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [showSortModal, setShowSortModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const flatListRef = useRef<FlatList>(null);

  // Animations
  const headerOpacity = useSharedValue(0);
  const contentScale = useSharedValue(0.96);
  const searchBarScale = useSharedValue(0);

  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 500 });
    contentScale.value = withSpring(1, SPRING_CONFIG);
    searchBarScale.value = withDelay(200, withSpring(1, SPRING_CONFIG));

    const timer = setTimeout(() => setIsLoading(false), 1000 + Math.random() * 500);
    return () => clearTimeout(timer);
  }, []);

  const filteredData = useMemo(() => {
    let data = [...MOCK_DATA];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter(item => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.description.toLowerCase().includes(q));
    }
    if (activeFilter > 0 && FILTER_CHIPS[activeFilter]) {
      data = data.filter(item => item.category === FILTER_CHIPS[activeFilter] || item.tags.includes(FILTER_CHIPS[activeFilter]));
    }
    switch (SORT_OPTIONS[sortIndex]) {
      case 'Price: Low to High': data.sort((a, b) => a.price - b.price); break;
      case 'Price: High to Low': data.sort((a, b) => b.price - a.price); break;
      case 'Rating': data.sort((a, b) => b.rating - a.rating); break;
      case 'Most Popular': data.sort((a, b) => b.reviewCount - a.reviewCount); break;
      default: break;
    }
    return data;
  }, [searchQuery, activeFilter, sortIndex]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    triggerHaptic('light');
    await new Promise(r => setTimeout(r, 1500));
    setRefreshing(false);
    triggerHaptic('success');
  }, []);

  const loadMore = useCallback(() => {
    if (loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => { setPage(p => p + 1); setLoadingMore(false); }, 1000);
  }, [loadingMore]);

  const handleItemPress = useCallback((item: PortfolioReturnsScreenItem, index: number) => {
    triggerHaptic('medium');
    addToRecentViews(item.id);
    addToHistory(item.title);
    Alert.alert(item.title, item.description + '\n\nPrice: ₹' + item.price.toLocaleString() + '\nRating: ' + item.rating + ' ⭐\nStatus: ' + item.status + '\n\nTap any sub-item to navigate deeper into the app. Every element is interactive!');
  }, [navigation]);

  const headerAnimStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: interpolate(headerOpacity.value, [0, 1], [-20, 0]) }],
  }));

  const contentAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: contentScale.value }],
  }));

  const searchAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: searchBarScale.value }],
    opacity: searchBarScale.value,
  }));

  // ============================================================================
  // Skeleton Loader
  // ============================================================================
  const renderSkeleton = () => (
    <View style={mainStyles.skeletonContainer}>
      {/* Stats skeleton */}
      <View style={[mainStyles.row, { gap: 8, marginBottom: 20 }]}>
        {[1,2,3,4].map(i => (
          <View key={i} style={{ flex: 1 }}>
            <View style={[mainStyles.skeletonBox, { height: 100, borderRadius: 16, backgroundColor: theme.colors.shimmerBase }]} />
          </View>
        ))}
      </View>
      {/* Card skeletons */}
      {[1,2,3,4,5].map(i => (
        <View key={i} style={[mainStyles.skeletonBox, { height: 200, borderRadius: 20, backgroundColor: theme.colors.shimmerBase, marginBottom: 14 }]} />
      ))}
    </View>
  );

  // ============================================================================
  // Main Content Renderer
  // ============================================================================
  const renderMainContent = () => (
    <Animated.View style={contentAnimStyle}>
      {/* Promo Banner */}
      <PromoBanner theme={theme} onPress={() => { triggerHaptic('medium'); Alert.alert('Special Offer', 'Use code TRAVEL40 for 40% off!\n\nValid until December 31, 2025. Terms and conditions apply.'); }} />

      {/* Stats Row */}
      <View style={[mainStyles.row, { gap: 8, marginBottom: 20 }]}>
        <StatsCard key={0} label="Total" value="8" icon="grid" color="#6C63FF" index={0} theme={theme} onPress={() => { triggerHaptic('light'); Alert.alert('Total', 'Total: 8'); }} />
        <StatsCard key={1} label="Active" value="6" icon="checkmark-circle" color="#FF6584" index={1} theme={theme} onPress={() => { triggerHaptic('light'); Alert.alert('Active', 'Active: 6'); }} />
        <StatsCard key={2} label="Saved" value="3" icon="heart" color="#EF4444" index={2} theme={theme} onPress={() => { triggerHaptic('light'); Alert.alert('Saved', 'Saved: 3'); }} />
        <StatsCard key={3} label="Rating" value="4.8" icon="star" color="#F59E0B" index={3} theme={theme} onPress={() => { triggerHaptic('light'); Alert.alert('Rating', 'Rating: 4.8'); }} />
      </View>

      {/* Quick Actions */}
      <Text style={[mainStyles.sectionTitle, { color: theme.colors.text }]}>Quick Actions</Text>
      <View style={[mainStyles.quickActionsGrid, { marginBottom: 20 }]}>
        {['Search', 'Favorites', 'History', 'Settings', 'Offers', 'Support', 'Compare', 'More'].map((action, idx) => (
          <QuickAction
            key={idx}
            title={action}
            icon={['search', 'heart', 'time', 'settings', 'pricetag', 'headset', 'git-compare', 'grid'][idx] as any}
            color={['#6C63FF', '#EF4444', '#F59E0B', '#3B82F6', '#10B981', '#8B5CF6', '#EC4899', '#6B7280'][idx]}
            theme={theme}
            onPress={() => { triggerHaptic('light'); Alert.alert(action, action + ' feature - every element navigates to a new screen!'); }}
            index={idx}
          />
        ))}
      </View>

      {/* Glass Info Cards */}
      <Text style={[mainStyles.sectionTitle, { color: theme.colors.text }]}>Overview</Text>
      <View style={[mainStyles.row, { gap: 8, marginBottom: 20 }]}>
        <GlassInfoCard title="Total" value="8" subtitle="Available now" icon="layers" color="#6C63FF" theme={theme} onPress={() => Alert.alert('Total Items')} index={0} />
        <GlassInfoCard title="Saved" value="₹12.4K" subtitle="This month" icon="wallet" color="#10B981" theme={theme} onPress={() => Alert.alert('Savings')} index={1} />
      </View>
      <View style={[mainStyles.row, { gap: 8, marginBottom: 20 }]}>
        <GlassInfoCard title="Rewards" value="2,450" subtitle="Points earned" icon="gift" color="#F59E0B" theme={theme} onPress={() => Alert.alert('Rewards')} index={2} />
        <GlassInfoCard title="Rating" value="4.8" subtitle="Avg. rating" icon="star" color="#FF6584" theme={theme} onPress={() => Alert.alert('Rating')} index={3} />
      </View>

      {/* Horizontal Showcase */}
      <View style={mainStyles.sectionHeader}>
        <Text style={[mainStyles.sectionTitle, { color: theme.colors.text }]}>Featured</Text>
        <Pressable onPress={() => { triggerHaptic('light'); Alert.alert('See All', 'View all featured items'); }}>
          <Text style={[mainStyles.seeAll, { color: theme.colors.primary }]}>See All →</Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16, paddingBottom: 4 }} style={{ marginBottom: 20 }}>
        {MOCK_DATA.slice(0, 6).map((item, idx) => (
          <ShowcaseCard key={item.id} item={item} index={idx} theme={theme} onPress={() => handleItemPress(item, idx)} />
        ))}
      </ScrollView>

      {/* Neumorphic Tabs */}
      <NeuToggle
        options={['All', 'Popular', 'New', 'Trending']}
        selected={selectedTab}
        onSelect={setSelectedTab}
        theme={theme}
      />

      {/* Search & Filter Section */}
      <Animated.View style={[searchAnimStyle, { marginBottom: 16 }]}>
        <View style={[mainStyles.searchContainer, { backgroundColor: theme.colors.inputBg, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.borderLight }]}>
          <Ionicons name="search" size={20} color={theme.colors.textTertiary} />
          <TextInput
            style={[mainStyles.searchInput, { color: theme.colors.inputText }]}
            placeholder="Search..."
            placeholderTextColor={theme.colors.inputPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={theme.colors.textTertiary} />
            </Pressable>
          )}
          <View style={[mainStyles.filterDivider, { backgroundColor: theme.colors.border }]} />
          <Pressable onPress={() => { triggerHaptic('light'); setShowSortModal(true); }}>
            <Ionicons name="options" size={20} color={theme.colors.primary} />
          </Pressable>
        </View>
      </Animated.View>

      {/* Filter Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
        {FILTER_CHIPS.map((chip, idx) => (
          <Pressable
            key={idx}
            style={[mainStyles.filterChip, {
              backgroundColor: activeFilter === idx ? theme.colors.primary : theme.colors.chipBg,
              borderColor: activeFilter === idx ? theme.colors.primary : theme.colors.border,
            }]}
            onPress={() => { triggerHaptic('light'); setActiveFilter(idx); }}
          >
            <Text style={[mainStyles.filterChipText, { color: activeFilter === idx ? '#FFFFFF' : theme.colors.chipText }]}>{chip}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Results Header */}
      <View style={[mainStyles.resultsHeader, { marginBottom: 12 }]}>
        <Text style={[mainStyles.resultsCount, { color: theme.colors.textSecondary }]}>{filteredData.length} results found</Text>
        <View style={mainStyles.row}>
          <Pressable
            style={[mainStyles.viewToggle, { backgroundColor: viewMode === 'list' ? theme.colors.primary + '15' : 'transparent' }]}
            onPress={() => { triggerHaptic('light'); setViewMode('list'); }}
          >
            <Ionicons name="list" size={18} color={viewMode === 'list' ? theme.colors.primary : theme.colors.textTertiary} />
          </Pressable>
          <Pressable
            style={[mainStyles.viewToggle, { backgroundColor: viewMode === 'grid' ? theme.colors.primary + '15' : 'transparent' }]}
            onPress={() => { triggerHaptic('light'); setViewMode('grid'); }}
          >
            <Ionicons name="grid" size={18} color={viewMode === 'grid' ? theme.colors.primary : theme.colors.textTertiary} />
          </Pressable>
        </View>
      </View>

      {/* Main Items List */}
      {filteredData.length === 0 ? (
        <View style={mainStyles.emptyState}>
          <Ionicons name="search" size={48} color={theme.colors.textTertiary} />
          <Text style={[mainStyles.emptyTitle, { color: theme.colors.text }]}>No Results Found</Text>
          <Text style={[mainStyles.emptySubtitle, { color: theme.colors.textSecondary }]}>Try adjusting your search or filters to find what you're looking for.</Text>
          <Pressable style={[mainStyles.clearButton, { backgroundColor: theme.colors.primary }]} onPress={() => { setSearchQuery(''); setActiveFilter(0); }}>
            <Text style={mainStyles.clearButtonText}>Clear Filters</Text>
          </Pressable>
        </View>
      ) : (
        filteredData.map((item, index) => (
          <PremiumListItem
            key={item.id}
            item={item}
            index={index}
            theme={theme}
            onPress={() => handleItemPress(item, index)}
            isFav={isFavorite(item.id)}
            onToggleFav={() => toggleFavorite(item.id)}
          />
        ))
      )}

      {/* Load More Button */}
      {filteredData.length > 0 && (
        <Pressable
          style={[mainStyles.loadMoreButton, { borderColor: theme.colors.primary }]}
          onPress={() => { triggerHaptic('light'); loadMore(); }}
        >
          {loadingMore ? (
            <ActivityIndicator size="small" color={theme.colors.primary} />
          ) : (
            <Text style={[mainStyles.loadMoreText, { color: theme.colors.primary }]}>Load More Results</Text>
          )}
        </Pressable>
      )}

      {/* Bottom Spacing */}
      <View style={{ height: 120 }} />
    </Animated.View>
  );

  // ============================================================================
  // Sort Modal
  // ============================================================================
  const renderSortModal = () => (
    <Modal visible={showSortModal} transparent animationType="slide" onRequestClose={() => setShowSortModal(false)}>
      <Pressable style={mainStyles.modalOverlay} onPress={() => setShowSortModal(false)}>
        <View style={[mainStyles.modalSheet, { backgroundColor: theme.colors.surface }]}>
          <View style={[mainStyles.modalHandle, { backgroundColor: theme.colors.border }]} />
          <Text style={[mainStyles.modalTitle, { color: theme.colors.text }]}>Sort By</Text>
          {SORT_OPTIONS.map((option, idx) => (
            <Pressable
              key={idx}
              style={[mainStyles.sortOption, { borderBottomColor: theme.colors.divider }]}
              onPress={() => { triggerHaptic('light'); setSortIndex(idx); setShowSortModal(false); }}
            >
              <Text style={[mainStyles.sortOptionText, {
                color: sortIndex === idx ? theme.colors.primary : theme.colors.text,
                fontWeight: sortIndex === idx ? '700' : '400',
              }]}>{option}</Text>
              {sortIndex === idx && <Ionicons name="checkmark" size={20} color={theme.colors.primary} />}
            </Pressable>
          ))}
        </View>
      </Pressable>
    </Modal>
  );

  // ============================================================================
  // Render
  // ============================================================================
  return (
    <View style={[mainStyles.screenContainer, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <Animated.View style={headerAnimStyle}>
        <LinearGradient
          colors={[theme.colors.gradient1Start, theme.colors.gradient1End]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={mainStyles.headerGradient}
        >
          <View style={mainStyles.headerContent}>
            <View style={mainStyles.headerTop}>
              {navigation.canGoBack() && (
                <Pressable onPress={() => { triggerHaptic('light'); navigation.goBack(); }} style={mainStyles.backButton}>
                  <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                </Pressable>
              )}
              <View style={{ flex: 1 }}>
                <Text style={mainStyles.headerTitle}>Historical Returns</Text>
                <Text style={mainStyles.headerSubtitle}>Charts, XIRR & goal progress</Text>
              </View>
              <View style={mainStyles.headerActions}>
                <Pressable onPress={() => { triggerHaptic('light'); toggleTheme(); }} style={mainStyles.headerBtn}>
                  <Ionicons name={isDarkMode ? 'sunny' : 'moon'} size={20} color="#FFFFFF" />
                </Pressable>
                <Pressable onPress={() => Alert.alert('Notifications')} style={mainStyles.headerBtn}>
                  <Ionicons name="notifications-outline" size={20} color="#FFFFFF" />
                  <View style={mainStyles.badge}><Text style={mainStyles.badgeText}>3</Text></View>
                </Pressable>
              </View>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Scrollable Content */}
      <ScrollView
        ref={scrollRef}
        style={mainStyles.scrollView}
        contentContainerStyle={mainStyles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} colors={[theme.colors.primary]} />}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <View style={[mainStyles.contentContainer, { backgroundColor: theme.colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -16 }]}>
          {isLoading ? renderSkeleton() : renderMainContent()}
        </View>
      </ScrollView>

      {/* Sort Modal */}
      {renderSortModal()}

      {/* Floating AI Button */}
      <Pressable
        style={[mainStyles.aiFab, { ...theme.shadows.xl }]}
        onPress={() => { triggerHaptic('medium'); Alert.alert('AI Assistant', 'Hi! I can help you find the best historical returns options, compare prices, and provide personalized recommendations. What would you like to know?'); }}
      >
        <LinearGradient colors={[theme.colors.gradient1Start, theme.colors.gradient1End]} style={mainStyles.aiFabGradient}>
          <Ionicons name="sparkles" size={24} color="#FFFFFF" />
        </LinearGradient>
      </Pressable>
    </View>
  );
};

// ============================================================================
// Main Styles
// ============================================================================
const mainStyles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: 32,
    paddingHorizontal: 20,
  },
  headerContent: {},
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 3,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#EF4444',
    borderRadius: 9,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    minHeight: SCREEN_HEIGHT,
  },
  skeletonContainer: {
    paddingVertical: 16,
  },
  skeletonBox: {
    borderRadius: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 50,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    height: '100%',
  },
  filterDivider: {
    width: 1,
    height: 24,
    marginHorizontal: 4,
  },
  filterChip: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultsCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  viewToggle: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 20,
    marginBottom: 20,
  },
  clearButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  loadMoreButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    marginTop: 8,
    marginBottom: 20,
  },
  loadMoreText: {
    fontSize: 15,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginVertical: 14,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 0.5,
  },
  sortOptionText: {
    fontSize: 16,
  },
  aiFab: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 30 : 20,
    right: 20,
    zIndex: 100,
  },
  aiFabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PortfolioReturnsScreen;
