import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';

// Wrap every screen in this: handles safe area + background colour for light/dark.
export default function Screen({ children, style, edges = ['top'] }) {
  const { colors } = useTheme();
  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={[{ flex: 1, paddingHorizontal: 24 }, style]}>{children}</View>
    </SafeAreaView>
  );
}
