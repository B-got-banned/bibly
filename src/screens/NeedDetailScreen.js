import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
  const need = NEEDS.find((n) => n.id === route.params?.needId) || NEEDS[0];
  const verses = getVersesByNeed(need.id);

  return (
    <Screen>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
          <Text style={[styles.topTitle, { color: colors.text }]}>Needs</Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: colors.text }]}>{need.title}</Text>

        {verses.length === 0 ? (
          <Text style={[styles.emptyText, { color: colors.muted }]}>
            No verses added for {need.title} yet.
          </Text>
        ) : (
          verses.map((v) => (
            <Pressable
              key={v.id}
              onPress={() => navigation.navigate('Reflect', { verseId: v.id })}
              style={[styles.verseRow, { borderBottomColor: colors.border }]}
            >
              <Text style={[styles.reference, { color: colors.muted }]}>
                {v.reference.toUpperCase()}
              </Text>
              <Text style={[styles.verseText, { color: colors.text }]}>"{v.text}"</Text>
            </Pressable>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    paddingVertical: 14,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topTitle: {
    fontFamily: fonts.headingBold,
    fontSize: 16,
    marginLeft: 16,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 40,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 24,
  },
  emptyText: {
    fontFamily: fonts.body,
    fontSize: 15,
    textAlign: 'center',
    marginTop: 24,
  },
  verseRow: {
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  reference: {
    fontFamily: fonts.bodySemi,
    fontSize: 12,
    letterSpacing: 2,
  },
  verseText: {
    fontFamily: fonts.serifItalic,
    fontSize: 20,
    lineHeight: 28,
    marginTop: 6,
  },
});
