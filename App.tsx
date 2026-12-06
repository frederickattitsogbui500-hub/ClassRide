import React from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './src/context/AppContext';
import { colors } from './src/theme';
import OnboardingWelcome from './src/screens/OnboardingWelcome';
import OnboardingTimetable from './src/screens/OnboardingTimetable';
import OnboardingHomeTravel from './src/screens/OnboardingHomeTravel';
import HomeScreen from './src/screens/HomeScreen';
import TimetableScreen from './src/screens/TimetableScreen';
import TripScreen from './src/screens/TripScreen';
import AlertsScreen from './src/screens/AlertsScreen';
import WalletScreen from './src/screens/WalletScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import HowItWorksScreen from './src/screens/HowItWorksScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.greenDark,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.cardBorder },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Timetable" component={TimetableScreen} />
      <Tab.Screen name="Trip" component={TripScreen} />
      <Tab.Screen name="Alerts" component={AlertsScreen} />
      <Tab.Screen name="Wallet" component={WalletScreen} />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { ready, onboarded } = useApp();

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.green} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {onboarded ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{ headerShown: true, title: 'Settings', headerTintColor: colors.navy }}
          />
          <Stack.Screen
            name="HowItWorks"
            component={HowItWorksScreen}
            options={{ headerShown: true, title: 'How it works', headerTintColor: colors.navy }}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="OnboardingWelcome" component={OnboardingWelcome} />
          <Stack.Screen
            name="OnboardingTimetable"
            component={OnboardingTimetable}
            options={{ headerShown: true, title: 'Your timetable', headerTintColor: colors.navy }}
          />
          <Stack.Screen
            name="OnboardingHomeTravel"
            component={OnboardingHomeTravel}
            options={{ headerShown: true, title: 'Home & travel', headerTintColor: colors.navy }}
          />
          <Stack.Screen
            name="HowItWorks"
            component={HowItWorksScreen}
            options={{ headerShown: true, title: 'How it works', headerTintColor: colors.navy }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  const content = (
    <AppProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <RootNavigator />
      </NavigationContainer>
    </AppProvider>
  );

  // Web only: render the app in a centered phone-width column so the
  // interface does not stretch across a wide desktop screen.
  // Native (iOS/Android) is completely unchanged.
  if (Platform.OS !== 'web') {
    return content;
  }

  return (
    <View style={styles.webShell}>
      <View style={styles.webColumn}>{content}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  webShell: { flex: 1, backgroundColor: colors.navyDark, alignItems: 'center' },
  webColumn: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    backgroundColor: colors.background,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.navySoft,
  },
});
