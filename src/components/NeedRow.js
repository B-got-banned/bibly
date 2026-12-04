import React from 'react';
import { Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';

// OWNER: Kobi. One row of the Needs list (icon + serif italic title + chevron + divider). See docs/design/5 & 6.
export default function NeedRow({ need, onPress }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 24, borderBottomWidth: 1, borderBottomColor: colors.border }}
    >
      <Ionicons name={need.icon} size={24} color={colors.text} />
      <Text style={{ flex: 1, marginLeft: 20, fontSize: 24, color: colors.text, fontFamily: fonts.serifItalic }}>{need.title}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );
}
