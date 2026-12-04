# Who builds what

The app already runs end-to-end with ugly placeholder screens and working navigation.
**Your job: replace the placeholder UI in YOUR files with the Figma design** (`docs/design/`).
Each file has a `TODO` comment at the top saying exactly what to build.

| Person | Files you own | Design |
|---|---|---|
| **Bethel** | `App.js`, `src/navigation/*`, `src/theme/*`, `src/components/Screen.js`, `PrimaryButton.js`, `README.md`, merging, final testing, demo/report | – |
| **Levi** | `screens/HomeScreen.js`, `screens/ReflectScreen.js` | 2, 3, 4 |
| **Kobi** | `screens/NeedsScreen.js`, `screens/NeedDetailScreen.js`, `components/NeedRow.js`, `components/DailyReflectionCard.js`, `data/needs.js` | 5, 6 |
| **Chieto** | `screens/NotificationsScreen.js`, `components/TimePickerModal.js`, `services/notifications.js`, `utils/time.js` | 7, 8 |
| **Daniel** | `screens/SignInScreen.js`, `context/AuthContext.js`, `data/verses.js` (write 20+ verses & reflections) | 1 |
| **Inioluwa** | `screens/SettingsScreen.js`, `screens/SavedReflectionsScreen.js`, `services/reflections.js`, help Daniel fill `verses.js` | not designed — match style of 7 |

## Suggested timeline
- **Fri night:** lead pushes repo; everyone clones, runs it, confirms it opens on their phone.
- **Sat:** everyone builds their screens (push every hour).
- **Sun morning:** lead pulls everything, fixes integration bugs, tests the full flow on a real phone.
- **Sun evening:** polish (light/dark, spacing, fonts), record a demo video as backup, finish report/slides.
- **Mon:** submit early. Don't touch anything an hour before.

## Full-flow checklist (test before submitting)
- [ ] Sign in -> lands on Home
- [ ] Home shows today's verse -> Reflect opens -> Save works -> appears in Settings > My Reflections
- [ ] Needs -> a need -> a verse -> Reflect
- [ ] Settings > Notifications: change time via popup, Save, "Send test" shows a notification
- [ ] Dark mode toggle changes every screen
- [ ] Sign out returns to Sign in
