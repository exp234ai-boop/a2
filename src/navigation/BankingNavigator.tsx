// ============================================================================
// TravelBank Ultra - Banking Mode Navigation
// Bottom tab navigator with stack navigators for each banking tab
// ============================================================================

import React from 'react';
import { Platform, View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/ThemeContext';

// Accounts Screens
import AccountsDashboardScreen from '../screens/banking/accounts/AccountsDashboardScreen';
import TransactionDetailsScreen from '../screens/banking/accounts/TransactionDetailsScreen';
import DisputeReportScreen from '../screens/banking/accounts/DisputeReportScreen';
import SupportChatScreen from '../screens/banking/accounts/SupportChatScreen';
import CardDetailsScreen from '../screens/banking/accounts/CardDetailsScreen';
import StatementViewScreen from '../screens/banking/accounts/StatementViewScreen';

// Send Money Screens
import SendMoneyHomeScreen from '../screens/banking/sendMoney/SendMoneyHomeScreen';
import EnterAmountScreen from '../screens/banking/sendMoney/EnterAmountScreen';
import ConfirmTransferScreen from '../screens/banking/sendMoney/ConfirmTransferScreen';
import EnterPINScreen from '../screens/banking/sendMoney/EnterPINScreen';
import TransferSuccessScreen from '../screens/banking/sendMoney/TransferSuccessScreen';
import TransferReceiptScreen from '../screens/banking/sendMoney/TransferReceiptScreen';

// Bills/Recharge Screens
import BillCategoriesScreen from '../screens/banking/bills/BillCategoriesScreen';
import BillProvidersScreen from '../screens/banking/bills/BillProvidersScreen';
import EnterBillDetailsScreen from '../screens/banking/bills/EnterBillDetailsScreen';
import BillDetailsScreen from '../screens/banking/bills/BillDetailsScreen';
import BillPaymentScreen from '../screens/banking/bills/BillPaymentScreen';
import BillPaymentSuccessScreen from '../screens/banking/bills/BillPaymentSuccessScreen';

// Investment Screens
import InvestmentsDashboardScreen from '../screens/banking/investments/InvestmentsDashboardScreen';
import FDListScreen from '../screens/banking/investments/FDListScreen';
import FDCalculatorScreen from '../screens/banking/investments/FDCalculatorScreen';
import FDInvestConfirmScreen from '../screens/banking/investments/FDInvestConfirmScreen';
import MutualFundListScreen from '../screens/banking/investments/MutualFundListScreen';
import MutualFundDetailsScreen from '../screens/banking/investments/MutualFundDetailsScreen';
import GoldInvestmentScreen from '../screens/banking/investments/GoldInvestmentScreen';
import GoldInvestDetailsScreen from '../screens/banking/investments/GoldInvestDetailsScreen';
import PortfolioViewScreen from '../screens/banking/investments/PortfolioViewScreen';
import PortfolioReturnsScreen from '../screens/banking/investments/PortfolioReturnsScreen';

const Tab = createBottomTabNavigator();
const AccountsStack = createStackNavigator();
const SendMoneyStack = createStackNavigator();
const BillsStack = createStackNavigator();
const InvestmentsStack = createStackNavigator();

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

function AccountsNavigator() {
  return (
    <AccountsStack.Navigator screenOptions={screenOptions}>
      <AccountsStack.Screen name="AccountsDashboard" component={AccountsDashboardScreen} />
      <AccountsStack.Screen name="TransactionDetailsScreen" component={TransactionDetailsScreen} />
      <AccountsStack.Screen name="DisputeReportScreen" component={DisputeReportScreen} />
      <AccountsStack.Screen name="SupportChatScreen" component={SupportChatScreen} />
      <AccountsStack.Screen name="CardDetailsScreen" component={CardDetailsScreen} />
      <AccountsStack.Screen name="StatementViewScreen" component={StatementViewScreen} />
    </AccountsStack.Navigator>
  );
}

function SendMoneyNavigator() {
  return (
    <SendMoneyStack.Navigator screenOptions={screenOptions}>
      <SendMoneyStack.Screen name="SendMoneyHome" component={SendMoneyHomeScreen} />
      <SendMoneyStack.Screen name="EnterAmountScreen" component={EnterAmountScreen} />
      <SendMoneyStack.Screen name="ConfirmTransferScreen" component={ConfirmTransferScreen} />
      <SendMoneyStack.Screen name="EnterPINScreen" component={EnterPINScreen} />
      <SendMoneyStack.Screen name="TransferSuccessScreen" component={TransferSuccessScreen} />
      <SendMoneyStack.Screen name="TransferReceiptScreen" component={TransferReceiptScreen} />
    </SendMoneyStack.Navigator>
  );
}

function BillsNavigator() {
  return (
    <BillsStack.Navigator screenOptions={screenOptions}>
      <BillsStack.Screen name="BillCategories" component={BillCategoriesScreen} />
      <BillsStack.Screen name="BillProvidersScreen" component={BillProvidersScreen} />
      <BillsStack.Screen name="EnterBillDetailsScreen" component={EnterBillDetailsScreen} />
      <BillsStack.Screen name="BillDetailsScreen" component={BillDetailsScreen} />
      <BillsStack.Screen name="BillPaymentScreen" component={BillPaymentScreen} />
      <BillsStack.Screen name="BillPaymentSuccessScreen" component={BillPaymentSuccessScreen} />
    </BillsStack.Navigator>
  );
}

function InvestmentsNavigator() {
  return (
    <InvestmentsStack.Navigator screenOptions={screenOptions}>
      <InvestmentsStack.Screen name="InvestmentsDashboard" component={InvestmentsDashboardScreen} />
      <InvestmentsStack.Screen name="FDListScreen" component={FDListScreen} />
      <InvestmentsStack.Screen name="FDCalculatorScreen" component={FDCalculatorScreen} />
      <InvestmentsStack.Screen name="FDInvestConfirmScreen" component={FDInvestConfirmScreen} />
      <InvestmentsStack.Screen name="MutualFundListScreen" component={MutualFundListScreen} />
      <InvestmentsStack.Screen name="MutualFundDetailsScreen" component={MutualFundDetailsScreen} />
      <InvestmentsStack.Screen name="GoldInvestmentScreen" component={GoldInvestmentScreen} />
      <InvestmentsStack.Screen name="GoldInvestDetailsScreen" component={GoldInvestDetailsScreen} />
      <InvestmentsStack.Screen name="PortfolioViewScreen" component={PortfolioViewScreen} />
      <InvestmentsStack.Screen name="PortfolioReturnsScreen" component={PortfolioReturnsScreen} />
    </InvestmentsStack.Navigator>
  );
}

const BankingNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'wallet';
          switch (route.name) {
            case 'Accounts': iconName = focused ? 'wallet' : 'wallet-outline'; break;
            case 'Send': iconName = focused ? 'send' : 'send-outline'; break;
            case 'Bills': iconName = focused ? 'receipt' : 'receipt-outline'; break;
            case 'Invest': iconName = focused ? 'trending-up' : 'trending-up-outline'; break;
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
      <Tab.Screen name="Accounts" component={AccountsNavigator} />
      <Tab.Screen name="Send" component={SendMoneyNavigator} />
      <Tab.Screen name="Bills" component={BillsNavigator} />
      <Tab.Screen name="Invest" component={InvestmentsNavigator} />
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

export default BankingNavigator;
