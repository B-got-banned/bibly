import React from 'react';
import { Pressable, Text } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';

// The main pill button ("REFLECT", "SAVE PREFERENCES").
export default function PrimaryButton({ title, onPress, style }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: colors.button,
          paddingVertical: 16,
          paddingHorizontal: 32,
          borderRadius: 999,
          alignItems: 'center',
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      <Text style={{ color: colors.buttonText, fontFamily: fonts.bodyBold, letterSpacing: 2, fontSize: 14 }}>
        {title.toUpperCase()}
      </Text>
    </Pressable>
  );
}
