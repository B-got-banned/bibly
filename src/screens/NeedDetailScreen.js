import React from 'react';
import { ScrollView, Text, Pressable } from 'react-native';
import Screen from '../components/Screen';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import { NEEDS } from '../data/needs';
import { getVersesByNeed } from '../data/verses';

// OWNER: Kobi — NOT in Figma, so keep it simple & consistent with the Needs screen style.
// Shows all verses for one need (route.params.needId). Tapping a verse opens Reflect.
// TODO: back arrow + title, then a nicely styled list of verses (reference + text).
export default function NeedDetailScreen({ route, navigation }) {
  const { colors } = useTheme();
  const need = NEEDS.find((n) => n.id === route.params.needId);
  const verses = getVersesByNeed(need.id);
  return (
    <Screen>
      <Text onPress={() => navigation.goBack()} style={{ color: colors.text, marginTop: 16 }}>← Back</Text>
      <Text style={{ color: colors.text, fontFamily: fonts.serifItalic, fontSize: 40, marginVertical: 16 }}>{need.title}</Text>
      <ScrollView>
        {verses.map((v) => (
          <Pressable key={v.id} onPress={() => navigation.navigate('Reflect', { verseId: v.id })} style={{ paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <Text style={{ color: colors.muted, fontSize: 12, letterSpacing: 2 }}>{v.reference.toUpperCase()}</Text>
            <Text style={{ color: colors.text, fontFamily: fonts.serifItalic, fontSize: 20, marginTop: 4 }}>{v.text}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
}
