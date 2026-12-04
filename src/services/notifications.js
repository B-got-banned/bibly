import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { getItem, setItem } from './storage';
import { getDailyVerse } from '../data/verses';

// OWNER: Chieto. Everything here is local (no server needed): the phone schedules the reminders itself.

const KEY = 'bibly:notificationPrefs';

// hour is 24h (0-23). The UI shows 12h with AM/PM — use utils/time.js to convert.
export const DEFAULT_PREFS = {
  morning: { enabled: true, hour: 7, minute: 30 },
  evening: { enabled: true, hour: 21, minute: 15 },
  focusAreas: ['faith-hope', 'anxiety-peace', 'gratitude'],
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function loadPrefs() {
  return (await getItem(KEY)) ?? DEFAULT_PREFS;
}

export async function savePrefs(prefs) {
  await setItem(KEY, prefs);
}

export async function ensurePermission() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('reminders', {
      name: 'Daily reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

function schedule(title, body, { hour, minute }) {
  return Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: 'reminders' },
  });
}

// Call when the user taps "Save preferences". Saves + (re)schedules everything.
export async function applyPrefs(prefs) {
  await savePrefs(prefs);
  await Notifications.cancelAllScheduledNotificationsAsync();
  const ok = await ensurePermission();
  if (!ok) return false;

  const verse = getDailyVerse();
  if (prefs.morning.enabled) await schedule('Morning Promise', `"${verse.text}" — ${verse.reference}`, prefs.morning);
  if (prefs.evening.enabled) await schedule('Evening Reflection', 'Take a quiet moment before sleep.', prefs.evening);
  return true;
}

// Handy for the demo: fires in 5 seconds.
export async function sendTestNotification() {
  if (!(await ensurePermission())) return false;
  const verse = getDailyVerse();
  await Notifications.scheduleNotificationAsync({
    content: { title: 'Morning Promise', body: `"${verse.text}" — ${verse.reference}` },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5, channelId: 'reminders' },
  });
  return true;
}
