# Bibly 🙏
A daily-promise spiritual companion app. Built with React Native + Expo by **BABY SHARKZ**
(Kobi, Bethel, Levi, Chieto, Daniel and Inioluwa).

Designs live in `docs/design/` (Levi's Figma exports). Who builds what: see **TEAM.md**.

---

## 1. Run it on your phone (everyone does this once)

You need: **Node.js (LTS)**, **Git**, and the **Expo Go** app on your phone (Play Store / App Store).
Phone and laptop must be on the **same Wi-Fi** (or use your phone hotspot).

```bash
git clone <REPO_URL>
cd bibly
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iPhone).
If it won't connect: `npx expo start --tunnel`. To clear weird cache errors: `npx expo start -c`.

> `node_modules/` is not in the repo (it's in `.gitignore`) — `npm install` creates it from `package.json`.

## 2. Git rules (no branches, so please follow these)

1. **Only edit the files you own** (listed in TEAM.md). Need a change elsewhere? Message the lead.
2. Before you start working: `git pull`
3. When you finish something small: 
   ```bash
   git add .
   git commit -m "home: built layout"
   git pull --rebase
   git push
   ```
4. Commit and push **often** (every hour at least). Never commit `node_modules`.
5. Don't run `npm install <something>` yourself — tell the lead, so `package.json` doesn't conflict.

## 3. How the app works

```
App.js                      fonts + providers (lead only)
src/navigation/             Sign-in -> 3 tabs (Home, Needs, Settings), each tab is a stack (lead only)
src/screens/                one file per screen
src/components/             reusable pieces (Screen, PrimaryButton, NeedRow, ...)
src/theme/                  colours + fonts + light/dark mode  -> useTheme()
src/data/                   verses.js and needs.js = our "database"
src/services/               storage (AsyncStorage), notifications, saved reflections
src/context/AuthContext.js  login state -> useAuth()
```

**Every screen starts like this:**
```js
const { colors } = useTheme();          // colours that auto-switch for light/dark
<Screen> ... </Screen>                  // safe area + background
<Text style={{ fontFamily: fonts.heading }}>   // fonts from src/theme/typography.js
```
Never hard-code colours like `'#000'` — use `colors.text`, `colors.bg` etc. so dark mode works.

**Navigating:** `navigation.navigate('Reflect', { verseId: 'psalm-46-10' })`.
Route names are listed at the top of `src/navigation/MainTabs.js`.

### "Backend"
There's no server. Verses/needs are in `src/data/`, and anything the user does (login state, saved
reflections, notification times, dark mode) is saved on the phone with AsyncStorage via `src/services/`.
Daily reminders are scheduled locally with `expo-notifications`. If we have time, `AuthContext` can be
swapped for Firebase Auth without touching any screen.

## 4. Setting up this repo from scratch (lead only)

```bash
npx create-expo-app@latest bibly --template blank
cd bibly
# copy App.js, src/, docs/, README.md, TEAM.md, .gitignore from the skeleton over the new project
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs \
  react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage \
  expo-notifications expo-font expo-status-bar @expo-google-fonts/playfair-display \
  @expo-google-fonts/eb-garamond @expo-google-fonts/manrope
git init && git add . && git commit -m "skeleton" && git branch -M main
git remote add origin <REPO_URL> && git push -u origin main
```
(`@expo/vector-icons` already ships with Expo.) In `app.json`, set `"name": "Bibly"` and `"slug": "bibly"`.
