import React, { useEffect, useState } from 'react';
import { ScrollView, Text, Alert } from 'react-native';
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

  return (
    <Screen>
      <ScrollView>
        <Text onPress={() => navigation.goBack()} style={{ color: colors.text, marginTop: 16 }}>← Back</Text>
        <Text style={{ color: colors.text, fontFamily: fonts.headingBold, fontSize: 32, marginVertical: 16 }}>Notifications</Text>
        <Text style={{ color: colors.text }}>Morning: {formatTime(prefs.morning.hour, prefs.morning.minute)}</Text>
        <Text style={{ color: colors.text }}>Evening: {formatTime(prefs.evening.hour, prefs.evening.minute)}</Text>
        <Text style={{ color: colors.muted, marginVertical: 12 }}>TODO: Chieto builds the real UI</Text>
        <PrimaryButton title="Save preferences" onPress={save} style={{ marginBottom: 12 }} />
        <PrimaryButton title="Send test (5s)" onPress={sendTestNotification} />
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
