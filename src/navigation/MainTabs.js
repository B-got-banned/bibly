import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';

import HomeScreen from '../screens/HomeScreen';
import ReflectScreen from '../screens/ReflectScreen';
import NeedsScreen from '../screens/NeedsScreen';
import NeedDetailScreen from '../screens/NeedDetailScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import SavedReflectionsScreen from '../screens/SavedReflectionsScreen';

// ⚠️ LEAD ONLY. Route names (use these in navigation.navigate(...)):
//   Home tab:     'HomeMain', 'Reflect'  (params: { verseId })
//   Needs tab:    'NeedsMain', 'NeedDetail' (params: { needId }), 'Reflect'
//   Settings tab: 'SettingsMain', 'Notifications', 'SavedReflections'

const Tab = createBottomTabNavigator();
const opts = { headerShown: false };

const HomeStack = createNativeStackNavigator();
function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={opts}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
      <HomeStack.Screen name="Reflect" component={ReflectScreen} />
    </HomeStack.Navigator>
  );
}

const NeedsStack = createNativeStackNavigator();
function NeedsStackScreen() {
  return (
    <NeedsStack.Navigator screenOptions={opts}>
      <NeedsStack.Screen name="NeedsMain" component={NeedsScreen} />
      <NeedsStack.Screen name="NeedDetail" component={NeedDetailScreen} />
      <NeedsStack.Screen name="Reflect" component={ReflectScreen} />
    </NeedsStack.Navigator>
  );
}

const SettingsStack = createNativeStackNavigator();
function SettingsStackScreen() {
  return (
    <SettingsStack.Navigator screenOptions={opts}>
      <SettingsStack.Screen name="SettingsMain" component={SettingsScreen} />
      <SettingsStack.Screen name="Notifications" component={NotificationsScreen} />
      <SettingsStack.Screen name="SavedReflections" component={SavedReflectionsScreen} />
    </SettingsStack.Navigator>
  );
}

const TABS = [
  { name: 'Home', label: 'HOME', icon: 'home', component: HomeStackScreen },
  { name: 'Needs', label: 'NEEDS', icon: 'heart', component: NeedsStackScreen },
  { name: 'Settings', label: 'SETTINGS', icon: 'settings', component: SettingsStackScreen },
];

export default function MainTabs() {
  const { colors } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.bg, borderTopColor: colors.border, height: 80, paddingTop: 8 },
        tabBarLabelStyle: { fontFamily: fonts.bodySemi, fontSize: 10, letterSpacing: 1 },
      }}
    >
      {TABS.map((t) => (
        <Tab.Screen
          key={t.name}
          name={t.name}
          component={t.component}
          options={{
            tabBarLabel: t.label,
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? t.icon : `${t.icon}-outline`} size={24} color={color} />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
