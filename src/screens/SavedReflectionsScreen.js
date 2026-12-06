import React, { useCallback, useState } from 'react';
import { FlatList, Text, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import Screen from '../components/Screen';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import { VERSES } from '../data/verses';
import { getSavedIds } from '../services/reflections';

// OWNER: Inioluwa — NOT in Figma. Lists verses the user tapped "Save to My Reflections" on.
export default function SavedReflectionsScreen({ navigation }) {
  const { colors } = useTheme();
  const [ids, setIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      setLoading(true);
      getSavedIds()
        .then((savedIds) => {
          if (isActive) setIds(savedIds);
        })
        .finally(() => {
          if (isActive) setLoading(false);
        });

      return () => {
        isActive = false;
      };
    }, [])
  );

  const verses = ids
    .map((id) => VERSES.find((verse) => verse.id === id))
    .filter(Boolean);

  return (
    <Screen>
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.goBack()}
        style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}
      >
        <Ionicons name="chevron-back" size={20} color={colors.text} />
        <Text style={{ color: colors.text, fontFamily: fonts.bodyMedium, marginLeft: 4 }}>Back</Text>
      </Pressable>
      <Text style={{ color: colors.text, fontFamily: fonts.headingBold, fontSize: 32, marginVertical: 16 }}>
        My Reflections
      </Text>
      {loading ? (
        <Text style={{ color: colors.muted, paddingVertical: 24 }}>Loading saved reflections...</Text>
      ) : (
        <FlatList
          data={verses}
          keyExtractor={(verse) => verse.id}
          contentContainerStyle={verses.length === 0 ? { flexGrow: 1 } : { paddingBottom: 24 }}
          ListEmptyComponent={
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
              <Ionicons name="book-outline" size={36} color={colors.muted} />
              <Text style={{ color: colors.text, fontFamily: fonts.headingBold, fontSize: 20, marginTop: 16 }}>
                Nothing saved yet
              </Text>
              <Text style={{ color: colors.muted, fontFamily: fonts.body, textAlign: 'center', marginTop: 8 }}>
                Tap Save on any reflection and it will appear here.
              </Text>
            </View>
          }
          renderItem={({ item: verse }) => (
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                navigation.getParent()?.navigate('Home', {
                  screen: 'Reflect',
                  params: { verseId: verse.id },
                })
              }
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderWidth: 1,
                borderRadius: 16,
                padding: 18,
                marginBottom: 12,
                opacity: pressed ? 0.75 : 1,
              })}
            >
              <View style={{ flex: 1, marginRight: 12 }}>
                <Text style={{ color: colors.muted, fontFamily: fonts.bodySemi, fontSize: 12, letterSpacing: 1.5 }}>
                  {verse.reference.toUpperCase()}
                </Text>
                <Text
                  numberOfLines={3}
                  style={{ color: colors.text, fontFamily: fonts.serifItalic, fontSize: 20, lineHeight: 27, marginTop: 8 }}
                >
                  {verse.text}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.muted} />
            </Pressable>
          )}
        />
      )}
    </Screen>
  );
}
 
