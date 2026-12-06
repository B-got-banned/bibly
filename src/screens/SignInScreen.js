import React from 'react';
import { View, Text, Pressable } from 'react-native';
import Screen from '../components/Screen';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../theme/ThemeContext';

export default function SignInScreen() {
  const { signIn } = useAuth();
  const { colors } = useTheme();

  return (
    <Screen style={{ justifyContent: 'center' }}>
      <View style={{ paddingHorizontal: 24, alignItems: 'center' }}>

        {/* Bibly Logo */}
        <View style={{
          width: 85,
          height: 85,
          borderRadius: 24,
          backgroundColor: '#E8DDFE',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 25
        }}>
          <Text style={{ fontSize: 42 }}>✨</Text>
        </View>

        {/* App Name */}
        <Text style={{
          fontSize: 34,
          fontWeight: 'bold',
          color: colors.text,
          marginBottom: 12
        }}>
          Bibly 🙏
        </Text>

        {/* Welcome Heading */}
        <Text style={{
          fontSize: 27,
          fontWeight: 'bold',
          color: colors.text,
          marginTop: 15
        }}>
          Welcome Back
        </Text>

        {/* Tagline */}
        <Text style={{
          fontSize: 15,
          color: colors.text,
          opacity: 0.7,
          marginTop: 10,
          marginBottom: 40,
          textAlign: 'center'
        }}>
          Find your daily grounding.
        </Text>

        {/* Apple Sign In */}
        <Pressable
          onPress={() => signIn('apple')}
          style={{
            backgroundColor: '#111111',
            width: '100%',
            padding: 17,
            borderRadius: 12,
            alignItems: 'center',
            marginBottom: 14
          }}
        >
          <Text style={{
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '600'
          }}>
            Continue with Apple
          </Text>
        </Pressable>

        {/* Google Sign In */}
        <Pressable
          onPress={() => signIn('google')}
          style={{
            backgroundColor: 'transparent',
            width: '100%',
            padding: 17,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: colors.border,
            alignItems: 'center'
          }}
        >
          <Text style={{
            color: colors.text,
            fontSize: 16,
            fontWeight: '600'
          }}>
            Continue with Google
          </Text>
        </Pressable>

        {/* Create Account */}
        <Text style={{
          color: colors.text,
          marginTop: 30,
          fontSize: 14
        }}>
          New to Bibly? Create an account
        </Text>

        {/* Terms */}
        <Text style={{
          color: colors.text,
          opacity: 0.6,
          fontSize: 11,
          textAlign: 'center',
          marginTop: 25,
          lineHeight: 18
        }}>
          By continuing, you agree to our Terms of Service
          and Privacy Policy.
        </Text>

      </View>
    </Screen>
  );
}