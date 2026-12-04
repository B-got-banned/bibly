import React from 'react';
import { View, Text } from 'react-native';
import Screen from '../components/Screen';
import PrimaryButton from '../components/PrimaryButton';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../theme/ThemeContext';

// OWNER: Daniel — design: docs/design/1bibly_signup.png
// TODO: sparkle logo in a rounded square, "Welcome Back", "Find your daily grounding.",
//       Apple button (dark), Google button (outlined), "New to Bibly? Create an account", terms text.
//       NOTE: name is Bibly now, not "Companion".
export default function SignInScreen() {
  const { signIn } = useAuth();
  const { colors } = useTheme();
  return (
    <Screen style={{ justifyContent: 'center' }}>
      <Text style={{ color: colors.text, fontSize: 28, marginBottom: 24 }}>Welcome Back (TODO: Daniel)</Text>
      <PrimaryButton title="Continue with Apple" onPress={() => signIn('apple')} style={{ marginBottom: 12 }} />
      <PrimaryButton title="Continue with Google" onPress={() => signIn('google')} />
    </Screen>
  );
}
