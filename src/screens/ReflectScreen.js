import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Share, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import { getVerseById } from '../data/verses';
import { isSaved, toggleSaved, markRead } from '../services/reflections';

// OWNER: Levi — design: docs/design/4bibly_reflect_d.png
// Receives route.params.verseId.
export default function ReflectScreen({ route, navigation }) {
  const { colors } = useTheme();
  const verse = getVerseById(route.params?.verseId);
  const [saved, setSaved] = useState(false);
  const [read, setRead] = useState(false);

  // check if this verse is already saved when the screen opens
  useEffect(() => {
    isSaved(verse.id).then(setSaved);
  }, [verse.id]);

  function shareVerse() {
    Share.share({ message: `"${verse.text}" (${verse.reference})` });
  }

  async function saveVerse() {
    const nowSaved = await toggleSaved(verse.id);
    setSaved(nowSaved);
  }

  async function markAsRead() {
    await markRead(verse.id);
    setRead(true);
  }

  return (
    <Screen>
      {/* Top bar: close, title, share */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.circle, { backgroundColor: colors.surface }]}>
          <Ionicons name="close" size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.topTitle, { color: colors.muted }]}>REFLECT</Text>
        <TouchableOpacity onPress={shareVerse} style={[styles.circle, { backgroundColor: colors.surface }]}>
          <Ionicons name="share-social-outline" size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingTop: 24, paddingBottom: 48 }}>
        {/* Sparkle icon */}
        <View style={[styles.sparkle, { backgroundColor: colors.surface }]}>
          <Ionicons name="sparkles" size={24} color={colors.text} />
        </View>

        {/* Verse */}
        <Text style={[styles.quote, { color: colors.text }]}>"{verse.text}"</Text>
        <View style={[styles.shortLine, { backgroundColor: colors.border }]} />
        <Text style={[styles.reference, { color: colors.muted }]}>{verse.reference.toUpperCase()}</Text>

        {/* Heading with a line after it */}
        <View style={styles.headingRow}>
          <Text style={[styles.heading, { color: colors.text }]}>The Heart of this Promise</Text>
          <View style={[styles.headingLine, { backgroundColor: colors.border }]} />
        </View>

        {/* Reflection paragraphs */}
        {verse.reflection.map((paragraph, index) => (
          <Text key={index} style={[styles.paragraph, { color: colors.textSoft }]}>
            {paragraph}
          </Text>
        ))}

        {/* Save button */}
        <TouchableOpacity onPress={saveVerse} style={[styles.saveButton, { backgroundColor: colors.button }]}>
          <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={20} color={colors.buttonText} />
          <Text style={[styles.saveText, { color: colors.buttonText }]}>
            {saved ? 'Saved to My Reflections' : 'Save to My Reflections'}
          </Text>
        </TouchableOpacity>

        {/* Mark as read */}
        <TouchableOpacity onPress={markAsRead} style={{ marginTop: 24 }}>
          <Text style={[styles.readText, { color: colors.muted }]}>
            {read ? 'Marked as Read ✓' : 'Mark as Read'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    letterSpacing: 3,
  },
  sparkle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 28,
  },
  quote: {
    fontFamily: fonts.heading,
    fontSize: 30,
    lineHeight: 44,
    textAlign: 'center',
  },
  shortLine: {
    width: 48,
    height: 1,
    alignSelf: 'center',
    marginTop: 24,
    marginBottom: 12,
  },
  reference: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 64,
    marginBottom: 20,
  },
  heading: {
    fontFamily: fonts.bodyBold,
    fontSize: 17,
  },
  headingLine: {
    flex: 1,
    height: 1,
    marginLeft: 16,
  },
  paragraph: {
    fontFamily: fonts.body,
    fontSize: 17,
    lineHeight: 33,
    marginBottom: 22,
  },
  saveButton: {
    marginTop: 40,
    height: 58,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    fontFamily: fonts.bodySemi,
    fontSize: 16,
    marginLeft: 10,
  },
  readText: {
    fontFamily: fonts.body,
    fontSize: 14,
    textAlign: 'center',
  },
});
