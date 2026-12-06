import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import { getDailyVerse } from '../data/verses';

// OWNER: Levi — design: docs/design/2bibly_home.png (light) & 3bibly_home_d.png (dark)
export default function HomeScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const verse = getDailyVerse();

  function openReflect() {
    navigation.navigate('Reflect', { verseId: verse.id });
  }

  function openSettings() {
    navigation.navigate('Settings');
  }

  return (
    <Screen>
      {/* Header: dark mode shows sparkle + "SPIRITUAL COMPANION", light mode shows menu + "SPIRITUAL" + profile */}
      {isDark ? (
        <View style={styles.header}>
          <Ionicons name="sparkles-outline" size={24} color={colors.muted} />
          <Text style={[styles.headerTitle, { color: colors.muted }]}>SPIRITUAL COMPANION</Text>
          <View style={{ width: 24 }} />
        </View>
      ) : (
        <View style={styles.header}>
          <TouchableOpacity onPress={openSettings}>
            <Ionicons name="menu-outline" size={28} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>SPIRITUAL</Text>
          <TouchableOpacity onPress={openSettings}>
            <Ionicons name="person-circle-outline" size={28} color={colors.text} />
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.body}>
        {/* top vertical line (light mode only) */}
        {!isDark && <View style={[styles.verticalLine, { backgroundColor: colors.border }]} />}

        <View style={styles.center}>
          {isDark && <Text style={[styles.label, { color: colors.muted }]}>DAILY PROMISE</Text>}

          <Text style={[styles.quote, { color: colors.text }]}>"{verse.text}"</Text>

          {!isDark && (
            <Text style={[styles.reference, { color: colors.muted }]}>{verse.reference.toUpperCase()}</Text>
          )}

          <TouchableOpacity
            onPress={openReflect}
            style={[styles.button, { backgroundColor: colors.button, marginTop: isDark ? 48 : 0 }]}
          >
            <Text style={[styles.buttonText, { color: colors.buttonText }]}>REFLECT</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.buttonText} />
          </TouchableOpacity>

          {/* short horizontal line (dark mode only) */}
          {isDark && <View style={[styles.horizontalLine, { backgroundColor: colors.border }]} />}
        </View>

        {/* bottom vertical line (light mode only) */}
        {!isDark && <View style={[styles.verticalLine, { backgroundColor: colors.border }]} />}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    letterSpacing: 4,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  center: {
    alignItems: 'center',
  },
  verticalLine: {
    width: 1,
    height: 64,
  },
  horizontalLine: {
    width: 48,
    height: 1,
    marginTop: 88,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    letterSpacing: 4,
    marginBottom: 20,
  },
  quote: {
    fontFamily: fonts.heading,
    fontSize: 32,
    lineHeight: 46,
    textAlign: 'center',
  },
  reference: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    letterSpacing: 4,
    marginTop: 28,
    marginBottom: 40,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  buttonText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    letterSpacing: 3,
    marginRight: 12,
  },
});
