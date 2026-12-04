import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import SignInScreen from '../screens/SignInScreen';
import MainTabs from './MainTabs';

// ⚠️ LEAD ONLY. Logged out -> SignIn. Logged in -> the 3 tabs.
const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { user, loading } = useAuth();
  if (loading) return null;
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? <Stack.Screen name="Main" component={MainTabs} /> : <Stack.Screen name="SignIn" component={SignInScreen} />}
    </Stack.Navigator>
  );
}
