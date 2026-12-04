import React from 'react';
import { Text, Pressable, Switch, View } from 'react-native';
import Screen from '../components/Screen';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { fonts } from '../theme/typography';

// OWNER: Inioluwa — NOT in Figma. Design it in the same style as the Notifications screen (docs/design/7).
// Rows: Notifications (->), My Reflections (->), Dark mode (Switch -> toggleTheme), Sign out, app version.
export default function SettingsScreen({ navigation }) {
  const { colors, isDark, toggleTheme } = useTheme();
  const { signOut } = useAuth();
  const row = { paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: colors.border };
  return (
    <Screen>
      <Text style={{ color: colors.text, fontFamily: fonts.headingBold, fontSize: 32, marginVertical: 24 }}>Settings</Text>
      <Pressable style={row} onPress={() => navigation.navigate('Notifications')}>
        <Text style={{ color: colors.text, fontSize: 18 }}>Notifications</Text>
      </Pressable>
      <Pressable style={row} onPress={() => navigation.navigate('SavedReflections')}>
        <Text style={{ color: colors.text, fontSize: 18 }}>My Reflections</Text>
      </Pressable>
      <View style={[row, { flexDirection: 'row', justifyContent: 'space-between' }]}>
        <Text style={{ color: colors.text, fontSize: 18 }}>Dark mode</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>
      <Pressable style={row} onPress={signOut}>
        <Text style={{ color: colors.text, fontSize: 18 }}>Sign out</Text>
      </Pressable>
    </Screen>
  );
}
