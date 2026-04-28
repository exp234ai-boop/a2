// ============================================================================
// TravelBank Ultra - Travel Mode Navigation
// Bottom tab navigator with stack navigators for each travel tab
// ============================================================================

import React from 'react';
import { Platform, View, Text, StyleSheet, Pressable } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/ThemeContext';

// Flight Screens
import FlightSearchScreen from '../screens/travel/flights/FlightSearchScreen';
import FlightResultsScreen from '../screens/travel/flights/FlightResultsScreen';
import FlightDetailsScreen from '../screens/travel/flights/FlightDetailsScreen';
import SeatSelectionScreen from '../screens/travel/flights/SeatSelectionScreen';
import PassengerDetailsScreen from '../screens/travel/flights/PassengerDetailsScreen';
import FlightPaymentScreen from '../screens/travel/flights/FlightPaymentScreen';
import FlightConfirmationScreen from '../screens/travel/flights/FlightConfirmationScreen';

// Hotel Screens
import HotelSearchScreen from '../screens/travel/hotels/HotelSearchScreen';
import HotelResultsScreen from '../screens/travel/hotels/HotelResultsScreen';
import HotelDetailsScreen from '../screens/travel/hotels/HotelDetailsScreen';
import RoomSelectionScreen from '../screens/travel/hotels/RoomSelectionScreen';
import HotelBookingFormScreen from '../screens/travel/hotels/HotelBookingFormScreen';
import HotelPaymentScreen from '../screens/travel/hotels/HotelPaymentScreen';
import HotelConfirmationScreen from '../screens/travel/hotels/HotelConfirmationScreen';

// Train/Bus Screens
import TrainSearchScreen from '../screens/travel/trains/TrainSearchScreen';
import TrainResultsScreen from '../screens/travel/trains/TrainResultsScreen';
import TrainSeatSelectionScreen from '../screens/travel/trains/TrainSeatSelectionScreen';
import TrainPassengerScreen from '../screens/travel/trains/TrainPassengerScreen';
import TrainFoodScreen from '../screens/travel/trains/TrainFoodScreen';
import TrainPaymentScreen from '../screens/travel/trains/TrainPaymentScreen';
import TrainConfirmationScreen from '../screens/travel/trains/TrainConfirmationScreen';

// Booking Screens
import AllBookingsScreen from '../screens/travel/bookings/AllBookingsScreen';
import BookingItineraryScreen from '../screens/travel/bookings/BookingItineraryScreen';
import CancelBookingScreen from '../screens/travel/bookings/CancelBookingScreen';
import ModifyBookingScreen from '../screens/travel/bookings/ModifyBookingScreen';

const Tab = createBottomTabNavigator();
const FlightsStack = createStackNavigator();
const HotelsStack = createStackNavigator();
const TrainsStack = createStackNavigator();
const BookingsStack = createStackNavigator();

const screenOptions = {
  headerShown: false,
  ...TransitionPresets.SlideFromRightIOS,
  gestureEnabled: true,
  cardStyleInterpolator: ({ current, layouts }: any) => ({
    cardStyle: {
      transform: [{ translateX: current.progress.interpolate({ inputRange: [0, 1], outputRange: [layouts.screen.width, 0] }) }],
      opacity: current.progress.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.3, 0.8, 1] }),
    },
    overlayStyle: {
      opacity: current.progress.interpolate({ inputRange: [0, 1], outputRange: [0, 0.5] }),
    },
  }),
};

function FlightsNavigator() {
  return (
    <FlightsStack.Navigator screenOptions={screenOptions}>
      <FlightsStack.Screen name="FlightSearch" component={FlightSearchScreen} />
      <FlightsStack.Screen name="FlightResultsScreen" component={FlightResultsScreen} />
      <FlightsStack.Screen name="FlightDetailsScreen" component={FlightDetailsScreen} />
      <FlightsStack.Screen name="SeatSelectionScreen" component={SeatSelectionScreen} />
      <FlightsStack.Screen name="PassengerDetailsScreen" component={PassengerDetailsScreen} />
      <FlightsStack.Screen name="FlightPaymentScreen" component={FlightPaymentScreen} />
      <FlightsStack.Screen name="FlightConfirmationScreen" component={FlightConfirmationScreen} />
    </FlightsStack.Navigator>
  );
}

function HotelsNavigator() {
  return (
    <HotelsStack.Navigator screenOptions={screenOptions}>
      <HotelsStack.Screen name="HotelSearch" component={HotelSearchScreen} />
      <HotelsStack.Screen name="HotelResultsScreen" component={HotelResultsScreen} />
      <HotelsStack.Screen name="HotelDetailsScreen" component={HotelDetailsScreen} />
      <HotelsStack.Screen name="RoomSelectionScreen" component={RoomSelectionScreen} />
      <HotelsStack.Screen name="HotelBookingFormScreen" component={HotelBookingFormScreen} />
      <HotelsStack.Screen name="HotelPaymentScreen" component={HotelPaymentScreen} />
      <HotelsStack.Screen name="HotelConfirmationScreen" component={HotelConfirmationScreen} />
    </HotelsStack.Navigator>
  );
}

function TrainsNavigator() {
  return (
    <TrainsStack.Navigator screenOptions={screenOptions}>
      <TrainsStack.Screen name="TrainSearch" component={TrainSearchScreen} />
      <TrainsStack.Screen name="TrainResultsScreen" component={TrainResultsScreen} />
      <TrainsStack.Screen name="TrainSeatSelectionScreen" component={TrainSeatSelectionScreen} />
      <TrainsStack.Screen name="TrainPassengerScreen" component={TrainPassengerScreen} />
      <TrainsStack.Screen name="TrainFoodScreen" component={TrainFoodScreen} />
      <TrainsStack.Screen name="TrainPaymentScreen" component={TrainPaymentScreen} />
      <TrainsStack.Screen name="TrainConfirmationScreen" component={TrainConfirmationScreen} />
    </TrainsStack.Navigator>
  );
}

function BookingsNavigator() {
  return (
    <BookingsStack.Navigator screenOptions={screenOptions}>
      <BookingsStack.Screen name="AllBookings" component={AllBookingsScreen} />
      <BookingsStack.Screen name="BookingItineraryScreen" component={BookingItineraryScreen} />
      <BookingsStack.Screen name="CancelBookingScreen" component={CancelBookingScreen} />
      <BookingsStack.Screen name="ModifyBookingScreen" component={ModifyBookingScreen} />
    </BookingsStack.Navigator>
  );
}

const TravelNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'airplane';
          switch (route.name) {
            case 'Flights': iconName = focused ? 'airplane' : 'airplane-outline'; break;
            case 'Hotels': iconName = focused ? 'bed' : 'bed-outline'; break;
            case 'Trains': iconName = focused ? 'train' : 'train-outline'; break;
            case 'Bookings': iconName = focused ? 'receipt' : 'receipt-outline'; break;
          }
          return (
            <View style={[tabStyles.iconContainer, focused && { backgroundColor: theme.colors.primary + '15' }]}>
              <Ionicons name={iconName} size={focused ? 24 : 22} color={color} />
              {focused && <View style={[tabStyles.activeIndicator, { backgroundColor: theme.colors.primary }]} />}
            </View>
          );
        },
        tabBarActiveTintColor: theme.colors.tabBarActive,
        tabBarInactiveTintColor: theme.colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: theme.colors.tabBarBg,
          borderTopColor: theme.colors.border,
          borderTopWidth: 0.5,
          height: Platform.OS === 'ios' ? 88 : 68,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          ...theme.shadows.lg,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },
        tabBarHideOnKeyboard: true,
      })}
      screenListeners={{
        tabPress: () => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        },
      }}
    >
      <Tab.Screen name="Flights" component={FlightsNavigator} />
      <Tab.Screen name="Hotels" component={HotelsNavigator} />
      <Tab.Screen name="Trains" component={TrainsNavigator} />
      <Tab.Screen name="Bookings" component={BookingsNavigator} />
    </Tab.Navigator>
  );
};

const tabStyles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 32,
    borderRadius: 16,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -4,
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
});

export default TravelNavigator;
