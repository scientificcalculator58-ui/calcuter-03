
# CipherCalc: Enigma Protocol

A highly secure, discreet utility that masquerades as a professional scientific calculator.

## 🚀 Key Features

- **Stealth Mode**: Appears as a fully functional scientific calculator.
- **Enigma Uplink**: Access a hidden, encrypted chat terminal by entering a secret code and pressing `=`.
- **Auto-Purge Protocol**: Messages self-destruct 24 hours after being read by the recipient.
- **Discreet Alerts**: Receive notifications disguised as "System Update" with the decoy message "ur calcution is ready".
- **Hardened Access**: No public registration. Only IDs manually whitelisted in the Firebase Console can log in.

## 🔐 Configuration (The Secret Code)

To set or change your secret unlock code:
1. Open `src/app/page.tsx`.
2. Locate line 18: `const ENIGMA_PROTOCOL_KEY = "777";`.
3. Change `"777"` to your desired numeric code.

## 🛠 Firebase Setup (Spark Free Plan)

The app is now configured with your project IDs. To ensure it works:

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project: **studio-3981866776-61849**.
3. Go to **Authentication** > **Sign-in method** and enable **Email/Password** and **Google**.
4. Go to **Firestore Database** and click **Create Database** (start in Test Mode or apply Security Rules).

## 🔐 Admin Setup (Manual User Creation)
Since registration is disabled for security:
1. In the Firebase Console, go to **Authentication** > **Users**.
2. Click **"Add User"**.
3. Create the email and password for your authorized agents.

## 📱 Mobile Installation

### For iOS (Safari)
1. Open your app URL in Safari.
2. Tap the **Share** button.
3. Select **"Add to Home Screen"**.
4. Name it "Calculator".

### For Android (Chrome)
1. Open your app URL in Chrome.
2. Tap the **Three Dots** menu.
3. Select **"Install app"**.
