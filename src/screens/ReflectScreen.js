import React, { useEffect, useState } from 'react';
import { ScrollView, Text, Pressable } from 'react-native';
import Screen from '../components/Screen';
import PrimaryButton from '../components/PrimaryButton';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import { getVerseById } from '../data/verses';
import { isSaved, toggleSaved, markRead } from '../services/reflections';

// OWNER: Levi — design: docs/design/4bibly_reflect_d.png
// Receives route.params.verseId.
// TODO: top bar (X close, "REFLECT", share icon), sparkle icon circle, quote, divider + reference,
//       "The Heart of this Promise" heading, reflection paragraphs, "Save to My Reflections" button, "Mark as Read".
//       Share icon -> use React Native's built-in Share API.
export default function ReflectScreen({ route, navigation }) {
  const { colors } = useTheme();
  const verse = getVerseById(route.params?.verseId);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    isSaved(verse.id).then(setSaved);
  }, [verse.id]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingVertical: 24 }}>
        <Text onPress={() => navigation.goBack()} style={{ color: colors.text }}>✕ Close</Text>
        <Text style={{ color: colors.text, fontFamily: fonts.heading, fontSize: 28, textAlign: 'center', marginVertical: 24 }}>
          "{verse.text}"
        </Text>
        <Text style={{ color: colors.muted, textAlign: 'center', marginBottom: 24 }}>{verse.reference}</Text>
        {verse.reflection.map((p, i) => (
          <Text key={i} style={{ color: colors.textSoft, fontFamily: fonts.body, fontSize: 16, lineHeight: 26, marginBottom: 16 }}>
            {p}
          </Text>
        ))}
        <PrimaryButton
          title={saved ? 'Saved ✓' : 'Save to My Reflections'}
          onPress={async () => setSaved(await toggleSaved(verse.id))}
        />
        <Pressable onPress={() => markRead(verse.id)}>
          <Text style={{ color: colors.muted, textAlign: 'center', marginTop: 16 }}>Mark as Read</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}
