
# CipherCalc: Enigma Protocol

A highly secure, discreet utility that masquerades as a professional scientific calculator. Optimized for mobile via Capacitor.

## 🚀 Key Features

- **Stealth Mode**: Appears as a fully functional scientific calculator.
- **Enigma Uplink**: Access a hidden, encrypted chat terminal by entering a secret code and pressing `=`.
- **Auto-Purge Protocol**: Messages self-destruct 24 hours after being read by the recipient.
- **Discreet Alerts**: Receive notifications disguised as "System Update" with the decoy message "ur calcution is ready".
- **Hardened Access**: No public registration. Only IDs manually whitelisted in the Firebase Console can log in.
- **Mobile Native**: Fully compatible with Android Studio and static export.

## 🔐 Configuration (The Secret Code)

To set or change your secret unlock code:
1. Open `src/app/page.tsx`.
2. Locate line 18: `const ENIGMA_PROTOCOL_KEY = "777";`.
3. Change `"777"` to your desired numeric code.

## 🛠 Firebase Setup (Spark Free Plan)

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. Enable **Email/Password** and **Google** auth.
4. Create a **Firestore** database.

## 🔐 Admin Setup (Manual User Creation)
Since registration is disabled for security:
1. In the Firebase Console, go to **Authentication** > **Users**.
2. Click **"Add User"**.
3. Create the email and password for your authorized agents.

## 📱 Rebuild & Sync to Android Studio

Whenever you make changes to the code, run these commands to update your mobile app:

```bash
# 1. Build the static web assets
npm run build

# 2. Sync the assets to Capacitor (Android/iOS)
npx cap sync

# 3. Open in Android Studio (if not already open)
npx cap open android
```

In Android Studio, click **"Run"** to deploy to your device or emulator.
