import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fonts } from '../theme/typography';
import { useTheme } from '../theme/ThemeContext';

// OWNER: Kobi. The light "DAILY REFLECTION" card at the bottom of Needs. See docs/design/5 & 6.
export default function DailyReflectionCard({ verse, onReadMore }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
      <Text style={[styles.label, { color: colors.muted }]}>DAILY REFLECTION</Text>
      <Text style={[styles.quote, { color: colors.cardText }]}>
        "{verse.text}"
      </Text>
      <Pressable onPress={onReadMore} style={styles.button}>
        <Text style={styles.buttonText}>READ MORE</Text>
        <Ionicons name="arrow-forward" size={14} color="#FFFFFF" style={styles.arrow} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    marginTop: 28,
    marginBottom: 24,
  },
  label: {
    fontFamily: fonts.body,
    letterSpacing: 3,
    fontSize: 11,
  },
  quote: {
    fontFamily: fonts.serifItalic,
    fontSize: 22,
    lineHeight: 32,
    textAlign: 'center',
    marginVertical: 22,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 999,
  },
  buttonText: {
    color: '#FFFFFF',
    fontFamily: fonts.bodyBold,
    letterSpacing: 2,
    fontSize: 12,
  },
  arrow: {
    marginLeft: 8,
  },
});
