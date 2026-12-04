import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { fonts } from '../theme/typography';
import { useTheme } from '../theme/ThemeContext';
import PrimaryButton from './PrimaryButton';

// OWNER: Kobi. The light "DAILY REFLECTION" card at the bottom of Needs. See docs/design/5 & 6.
export default function DailyReflectionCard({ verse, onReadMore }) {
  const { colors } = useTheme();
  return (
    <View style={{ backgroundColor: colors.cardBg, padding: 24, alignItems: 'center' }}>
      <Text style={{ color: colors.cardText, fontFamily: fonts.body, letterSpacing: 3, fontSize: 12 }}>DAILY REFLECTION</Text>
      <Text style={{ color: colors.cardText, fontFamily: fonts.serifItalic, fontSize: 22, textAlign: 'center', marginVertical: 20 }}>
        "{verse.text}"
      </Text>
      <Pressable
            onPress={onReadMore}
            style={({ pressed }) => [
              {
                backgroundColor: '#0F172A',
                paddingVertical: 16,
                paddingHorizontal: 32,
                borderRadius: 999,
                alignItems: 'center',
                opacity: pressed ? 0.8 : 1,
              }
            ]}
          >
            <Text style={{ color: '#FFFFFF', fontFamily: fonts.bodyBold, letterSpacing: 2, fontSize: 14 }}>READ MORE</Text>
          </Pressable>
    </View>
  );
}
