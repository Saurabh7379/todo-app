# Mobile To-Do (React + Vite)

Mobile-first To-Do app for both desktop and mobile browsers (Android/iOS/desktop).

## Build a real Android APK

This project is already configured with Capacitor Android.

### 1) One-time requirements

- Install Android Studio (includes Android SDK + emulator tools).
- Install Java 17 (or use Android Studio's embedded JDK).
- On macOS, verify Java:

```bash
java -version
```

### 2) Build/sync web code into Android

```bash
cd "todo-app"
npm install
npm run cap:sync
```

### 3) Create a debug APK (quick install on phone)

```bash
npm run apk:debug
```

APK output path:
- `android/app/build/outputs/apk/debug/app-debug.apk`

### 4) Install APK on your Android phone

- Enable **Developer options** + **USB debugging** on your phone.
- Connect phone over USB.
- Install with adb:

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

Or copy the APK to phone storage and open it (allow "Install unknown apps" when prompted).

### 5) Build a release APK

```bash
npm run apk:release
```

Unsigned release path:
- `android/app/build/outputs/apk/release/app-release-unsigned.apk`

For Play Store/public distribution, sign the build in Android Studio:
- Open project: `npm run android:open`
- Android Studio menu: **Build > Generate Signed Bundle / APK**
- Choose **APK** and create/use a keystore.

## Run locally

```bash
cd "todo-app"
npm install
npm run dev
```

Open the shown URL (typically `http://localhost:5173`).

## Build

```bash
npm run build
```

## Notifications / reminders (Web Notifications API)

This app shows reminders in two ways:
1. **In-app reminder (always):** when the app is open and a task reaches its due time, it shows a toast.
2. **Browser notification (optional):** if you grant permission, it uses the **Web Notifications API** to display a system notification.

### Scheduling behavior

Because this is a frontend-only React app, reminders are scheduled **only while the tab is open**:
- Each incomplete task is converted into a due timestamp from:
  - `dueDate` + `dueTime` if provided
  - otherwise `dueDate` + **default time `09:00`**
- For tasks in the future, the app sets a `setTimeout()` for the exact due timestamp.
- If you open the app **after** the scheduled time but the due date is **today**, it will fire the reminder immediately (once).

### Permission handling

- Permission is requested **on the first task you add** (user gesture).
- If permission is denied/unavailable, reminders still appear **in-app**.

## Local storage persistence

All tasks are persisted in `localStorage` under:
- `todo-mobile.todos.v1`

Each task also stores lightweight reminder bookkeeping to prevent duplicates:
- `lastReminderDueKey` (computed as `${dueDate}|${dueTimeOrDefault}`)
- `lastReminderSentAt`

Theme is persisted under:
- `todo-mobile.theme.v1`

