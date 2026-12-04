import React, { useCallback, useState } from 'react';
import { FlatList, Text, Pressable } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Screen from '../components/Screen';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import { getVerseById } from '../data/verses';
import { getSavedIds } from '../services/reflections';

// OWNER: Inioluwa — NOT in Figma. Lists verses the user tapped "Save to My Reflections" on.
// TODO: back arrow, title, nice list items, empty state ("Nothing saved yet — tap Save on any reflection.").
export default function SavedReflectionsScreen({ navigation }) {
  const { colors } = useTheme();
  const [ids, setIds] = useState([]);

  // re-load every time the screen comes into focus
  useFocusEffect(useCallback(() => { getSavedIds().then(setIds); }, []));

  return (
    <Screen>
      <Text onPress={() => navigation.goBack()} style={{ color: colors.text, marginTop: 16 }}>← Back</Text>
      <Text style={{ color: colors.text, fontFamily: fonts.headingBold, fontSize: 32, marginVertical: 16 }}>My Reflections</Text>
      <FlatList
        data={ids}
        keyExtractor={(id) => id}
        ListEmptyComponent={<Text style={{ color: colors.muted }}>Nothing saved yet.</Text>}
        renderItem={({ item }) => {
          const v = getVerseById(item);
          return (
            <Pressable onPress={() => navigation.getParent()?.navigate('Home', { screen: 'Reflect', params: { verseId: v.id } })} style={{ paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
              <Text style={{ color: colors.muted, fontSize: 12 }}>{v.reference}</Text>
              <Text style={{ color: colors.text, fontFamily: fonts.serifItalic, fontSize: 20 }}>{v.text}</Text>
            </Pressable>
          );
        }}
      />
    </Screen>
  );
}
