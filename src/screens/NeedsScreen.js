import React, { useState } from 'react';
import { ScrollView, Text, View, Pressable, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
  const [showSearch, setShowSearch] = useState(false);
  const [search, setSearch] = useState('');

  const filteredNeeds = NEEDS.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Screen>
      <View style={styles.topBar}>
        <View style={styles.topLeft}>
          <Pressable onPress={() => navigation.navigate('Home')}>
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </Pressable>
          <Text style={[styles.topTitle, { color: colors.text }]}>Needs</Text>
        </View>

        <Pressable
          onPress={() => {
            if (showSearch) setSearch('');
            setShowSearch(!showSearch);
          }}
        >
          <Ionicons name={showSearch ? 'close-outline' : 'search-outline'} size={22} color={colors.text} />
        </Pressable>
      </View>

      {showSearch && (
        <TextInput
          placeholder="Search needs..."
          placeholderTextColor={colors.muted}
          value={search}
          onChangeText={setSearch}
          style={[styles.searchInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
        />
      )}

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={[styles.bigTitle, { color: colors.text }]}>Needs</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>FIND GUIDANCE FOR YOUR HEART.</Text>

        {filteredNeeds.map((n) => (
          <NeedRow key={n.id} need={n} onPress={() => navigation.navigate('NeedDetail', { needId: n.id })} />
        ))}

        <DailyReflectionCard verse={verse} onReadMore={() => navigation.navigate('Reflect', { verseId: verse.id })} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topTitle: {
    fontFamily: fonts.headingBold,
    fontSize: 16,
    marginLeft: 16,
  },
  searchInput: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: fonts.body,
    fontSize: 15,
    marginBottom: 8,
  },
  bigTitle: {
    fontFamily: fonts.heading,
    fontSize: 44,
    textAlign: 'center',
    marginTop: 20,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 12,
    letterSpacing: 3,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 24,
  },
});
