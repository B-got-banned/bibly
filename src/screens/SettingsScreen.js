import React from 'react';
import { Text, Pressable, Switch, View } from 'react-native';
import Screen from '../components/Screen';
import { useTheme } from '../theme/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { fonts } from '../theme/typography';
import { Ionicons } from '@expo/vector-icons';
import appConfig from '../../app.json';

// OWNER: Inioluwa — NOT in Figma. Design it in the same style as the Notifications screen (docs/design/7).
// Rows: Notifications (->), My Reflections (->), Dark mode (Switch -> toggleTheme), Sign out, app version.
export default function SettingsScreen({ navigation }) {
  const { colors, isDark, toggleTheme } = useTheme();
  const { signOut } = useAuth();
  const row = { paddingVertical: 30, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 16 };
  return (
    <Screen>
      <Text style={{ color: colors.text, fontFamily: fonts.headingBold, fontSize: 32, marginVertical: 24, textAlign: 'center' }}>Settings</Text>
      <Pressable style={row} onPress={() => navigation.navigate('Notifications')}>
        <Ionicons name='notifications' size={24} color={colors.text}/>
        <Text style={{ color: colors.text, fontSize: 18 }}>Notifications</Text>
        <Ionicons name='chevron-forward' size={24} color={colors.text} style={{ marginLeft: 'auto' }}/>
      </Pressable>
      <Pressable style={row} onPress={() => navigation.navigate('SavedReflections')}>
        <Ionicons name='book' size={24} color={colors.text}/>
        <Text style={{ color: colors.text, fontSize: 18 }}>My Reflections</Text>
        <Ionicons name='chevron-forward' size={24} color={colors.text} style={{ marginLeft: 'auto' }}/>
      </Pressable>
      <View style={[row, { flexDirection: 'row', justifyContent: 'space-between' }]}>
        <Ionicons 
        name={isDark ? 'sunny' : 'moon'} 
        size={24} color={colors.text}/>
        <Text style={{ color: colors.text, fontSize: 18, flex: 1 }}>{isDark ? 'Light mode' : 'Dark mode'}</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>
      <Pressable style={row} onPress={signOut}>
        <Ionicons name='log-out' size={24} color={colors.text}/>
        <Text style={{ color: colors.text, fontSize: 18 }}>Sign out</Text>
      </Pressable>
      <Text style={{ color: colors.muted, fontSize: 14, marginTop: 16, textAlign: 'right' }}>Version {appConfig.expo.version}</Text>
    </Screen>
  );
}
