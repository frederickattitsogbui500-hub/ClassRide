import './src/i18n';
import React from 'react';
import { ActivityIndicator, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator, type BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './src/context/AppContext';
import { colors, radius } from './src/theme';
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

// Pill tab button: clear opacity feedback when a tab is pressed.
function PillTabButton(props: BottomTabBarButtonProps) {
  return <TouchableOpacity {...props} activeOpacity={0.7} />;
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarButton: PillTabButton,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 0,
          paddingTop: 8,
          paddingBottom: 8,
          elevation: 8,
          shadowColor: colors.navy,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },
        // Each tab is an oval pill: the active one fills with its own
        // soft accent colour, inactive ones stay plain and muted.
        tabBarItemStyle: {
          borderRadius: 999,
          marginHorizontal: 4,
          marginVertical: 6,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarActiveTintColor: colors.greenDark,
          tabBarActiveBackgroundColor: colors.greenSoft,
        }}
      />
      <Tab.Screen
        name="Timetable"
        component={TimetableScreen}
        options={{
          tabBarActiveTintColor: colors.blueDark,
          tabBarActiveBackgroundColor: colors.blueSoft,
        }}
      />
      <Tab.Screen
        name="Trip"
        component={TripScreen}
        options={{
          tabBarActiveTintColor: colors.violetDark,
          tabBarActiveBackgroundColor: colors.violetSoft,
        }}
      />
      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{
          tabBarActiveTintColor: colors.amberDark,
          tabBarActiveBackgroundColor: colors.amberSoft,
        }}
      />
      <Tab.Screen
        name="Wallet"
        component={WalletScreen}
        options={{
          tabBarActiveTintColor: colors.tealDark,
          tabBarActiveBackgroundColor: colors.tealSoft,
        }}
      />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { ready, onboarded } = useApp();
  const { t } = useTranslation();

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
            options={{ headerShown: true, title: t('settings.title'), headerTintColor: colors.navy }}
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
      {/*
        Linking is intentionally OFF. The demo is hosted under the
        /ClassRide subpath on GitHub Pages, and React Navigation builds
        root-relative tab hrefs (e.g. /Main/Timetable) that ignore the
        subpath — tapping a tab then did a full browser navigation to a
        page that does not exist (GitHub 404). With linking disabled,
        the tab buttons have no href, taps only navigate in-app, and
        the address bar stays on the demo URL. No deep-link handling
        existed before, so nothing is lost; native behaviour is
        unchanged. (prefixes is required by the type but is not used
        on web; it records the deployed base URL.)
      */}
      <NavigationContainer
        linking={{
          enabled: false,
          prefixes: ['https://frederickattitsogbui500-hub.github.io/ClassRide'],
        }}
      >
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
    marginVertical: 16,
    backgroundColor: colors.background,
    // Rounded like a mobile phone: big corner radius, content clipped
    // inside it, soft shadow so it reads as a device on the page.
    borderRadius: radius.phone,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.navySoft,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.35,
    shadowRadius: 32,
    elevation: 16,
  },
});
