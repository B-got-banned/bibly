import React from 'react';
import { View, Text } from 'react-native';
import Screen from '../components/Screen';
import PrimaryButton from '../components/PrimaryButton';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import { getDailyVerse } from '../data/verses';

// OWNER: Levi — design: docs/design/2bibly_home.png (light) & 3bibly_home_d.png (dark)
// TODO: header ("BIBLY" title, menu + profile icons), big Playfair italic quote, "PSALM 46:10" reference,
//       REFLECT button, thin vertical divider lines. Dark mode shows "DAILY PROMISE" label instead.
//       Colours/fonts come from useTheme() and fonts — don't hard-code.
export default function HomeScreen({ navigation }) {
  const { colors } = useTheme();
  const verse = getDailyVerse();
  return (
    <Screen style={{ justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.text, fontFamily: fonts.heading, fontSize: 32, textAlign: 'center' }}>
        "{verse.text}"
      </Text>
      <Text style={{ color: colors.muted, letterSpacing: 3, marginVertical: 24 }}>{verse.reference.toUpperCase()}</Text>
      <PrimaryButton title="Reflect" onPress={() => navigation.navigate('Reflect', { verseId: verse.id })} />
    </Screen>
  );
}
