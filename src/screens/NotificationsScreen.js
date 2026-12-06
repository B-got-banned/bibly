import React, { useEffect, useState } from 'react';
import { ScrollView, Text, Alert, View, Switch, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import PrimaryButton from '../components/PrimaryButton';
import TimePickerModal from '../components/TimePickerModal';
import { useTheme } from '../theme/ThemeContext';
import { fonts } from '../theme/typography';
import { FOCUS_AREAS } from '../data/needs';
import { formatTime } from '../utils/time';
import { loadPrefs, applyPrefs, sendTestNotification, DEFAULT_PREFS } from '../services/notifications';

// OWNER: Chieto — design: docs/design/7bibly_notifications.png & 8bibly_notifications_popup.png
// State shape = DEFAULT_PREFS in services/notifications.js
// TODO: back arrow + "Notifications" (Playfair), "DAILY REMINDERS" section: Morning Promise & Evening Reflection
//       each with icon, subtitle, Switch, and "Delivery Time" chip that opens TimePickerModal;
//       "FOCUS AREAS" checklist (FOCUS_AREAS); SAVE PREFERENCES button -> applyPrefs(prefs).
export default function NotificationsScreen({ navigation }) {
  const { colors } = useTheme();
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [pickerFor, setPickerFor] = useState(null); // 'morning' | 'evening' | null

  useEffect(() => {
    loadPrefs().then(setPrefs);
  }, []);

  const save = async () => {
    const ok = await applyPrefs(prefs);
    Alert.alert(ok ? 'Saved' : 'Notifications are turned off in your phone settings');
  };

   const toggleFocus = (id) => {
    const has = prefs.focusAreas.includes(id);
    const next = has
      ? prefs.focusAreas.filter((x) => x !== id)
      : [...prefs.focusAreas, id];
    setPrefs({ ...prefs, focusAreas: next });
  };
  return (
    <Screen>
      <ScrollView>
<Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => navigation.goBack()} style={{ marginTop: 16 }} />
        <Text style={{ color: colors.text, fontFamily: fonts.headingBold, fontSize: 32, marginVertical: 16 }}>Notifications</Text>
        <Text style={{ color: colors.muted, fontSize: 13, letterSpacing: 1, marginTop: 8, marginBottom: 16 }}>DAILY REMINDERS</Text>

<View style={{ flexDirection: 'row', alignItems: 'center' }}>
  <Ionicons name="sunny-outline" size={24} color={colors.text} />
  <View style={{ flex: 1, marginLeft: 12 }}>
    <Text style={{ color: colors.text, fontSize: 18, fontWeight: '600' }}>Morning Promise</Text>
    <Text style={{ color: colors.muted }}>Start your day with faith</Text>
  </View>
    <Switch
    value={prefs.morning.enabled}
    onValueChange={(value) =>
      setPrefs({ ...prefs, morning: { ...prefs.morning, enabled: value } })
    }
  />
</View>
<View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, marginLeft: 36, marginBottom: 24 }}>
  <Text style={{ color: colors.muted }}>Delivery Time</Text>
  <Pressable
    onPress={() => setPickerFor('morning')}
    style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10 }}
  >
    <Text style={{ color: colors.text, marginRight: 8 }}>{formatTime(prefs.morning.hour, prefs.morning.minute)}</Text>
    <Ionicons name="time-outline" size={16} color={colors.text} />
  </Pressable>
</View>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
  <Ionicons name="moon-outline" size={24} color={colors.text} />
  <View style={{ flex: 1, marginLeft: 12 }}>
    <Text style={{ color: colors.text, fontSize: 18, fontWeight: '600' }}>Evening Reflection</Text>
    <Text style={{ color: colors.muted }}>A moment of peace before sleep</Text>
  </View>
  <Switch
    value={prefs.evening.enabled}
    onValueChange={(value) =>
      setPrefs({ ...prefs, evening: { ...prefs.evening, enabled: value } })
    }
  />
</View>

<View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, marginLeft: 36, marginBottom: 24 }}>
  <Text style={{ color: colors.muted }}>Delivery Time</Text>
  <Pressable
    onPress={() => setPickerFor('evening')}
    style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10 }}
  >
    <Text style={{ color: colors.text, marginRight: 8 }}>{formatTime(prefs.evening.hour, prefs.evening.minute)}</Text>
    <Ionicons name="time-outline" size={16} color={colors.text} />
  </Pressable>
</View>  
<Text style={{ color: colors.muted, fontSize: 13, letterSpacing: 1, marginBottom: 8 }}>FOCUS AREAS</Text>

{FOCUS_AREAS.map((area) => {
  const selected = prefs.focusAreas.includes(area.id);
  return (
    <Pressable
      key={area.id}
      onPress={() => toggleFocus(area.id)}
      style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}
    >
      <Text style={{ color: colors.text, fontSize: 18 }}>{area.label}</Text>
      {selected ? (
        <Ionicons name="checkmark" size={22} color={colors.text} />
      ) : (
        <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 1, borderColor: colors.border }} />
      )}
    </Pressable>
  );
})}
       <Pressable
  onPress={save}
  style={{ backgroundColor: colors.button, borderRadius: 16, paddingVertical: 18, alignItems: 'center', marginTop: 24, marginBottom: 12 }}
>
  <Text style={{ color: colors.buttonText, fontWeight: '700', fontSize: 15, letterSpacing: 1.5 }}>SAVE PREFERENCES</Text>
</Pressable>
      </ScrollView>
      <TimePickerModal
        visible={!!pickerFor}
        hour={pickerFor ? prefs[pickerFor].hour : 0}
        minute={pickerFor ? prefs[pickerFor].minute : 0}
        onCancel={() => setPickerFor(null)}
        onSave={(hour, minute) => {
          setPrefs({ ...prefs, [pickerFor]: { ...prefs[pickerFor], hour, minute } });
          setPickerFor(null);
        }}
      />
    </Screen>
  );
}
