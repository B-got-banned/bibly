import React from 'react';
import { ScrollView, Text } from 'react-native';
import Screen from '../components/Screen';
import NeedRow from '../components/NeedRow';
import DailyReflectionCard from '../components/DailyReflectionCard';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import { NEEDS } from '../data/needs';
import { getDailyVerse } from '../data/verses';

// OWNER: Kobi — design: docs/design/5bibly_needs.png (light) & 6bibly_needs_d.png (dark)
// TODO: top bar (back arrow, "Needs", search icon), big "Needs" title + "FIND GUIDANCE FOR YOUR HEART."
//       subtitle, then the list (NeedRow) and the DailyReflectionCard at the bottom.
//       Bonus: make the search icon filter the list.
export default function NeedsScreen({ navigation }) {
  const { colors } = useTheme();
  const verse = getDailyVerse();
  return (
    <Screen>
      <ScrollView>
        <Text style={{ color: colors.text, fontFamily: fonts.serifItalic, fontSize: 44, textAlign: 'center', marginTop: 24 }}>Needs</Text>
        <Text style={{ color: colors.muted, letterSpacing: 3, textAlign: 'center', marginBottom: 24 }}>FIND GUIDANCE FOR YOUR HEART.</Text>
        {NEEDS.map((n) => (
          <NeedRow key={n.id} need={n} onPress={() => navigation.navigate('NeedDetail', { needId: n.id })} />
        ))}
        <DailyReflectionCard verse={verse} onReadMore={() => navigation.navigate('Reflect', { verseId: verse.id })} />
      </ScrollView>
    </Screen>
  );
}
