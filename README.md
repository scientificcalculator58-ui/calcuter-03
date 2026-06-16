# CipherCalc: Enigma Protocol

A highly secure, discreet utility that masquerades as a professional scientific calculator.

## 🚀 Key Features

- **Stealth Mode**: Appears as a fully functional scientific calculator to any casual observer.
- **Enigma Uplink**: Access a hidden, encrypted chat terminal by entering a secret code and pressing `=`.
- **Auto-Purge Protocol**: Messages self-destruct 60 seconds after being read by the recipient.
- **Discreet Alerts**: Receive notifications disguised as "Calculation Results" to maintain cover even when the app is locked.
- **Hardened Access**: No public registration. Only IDs manually whitelisted in the Firebase Console can establish a link.

## 🔐 Configuration (The Secret Code)

To set or change your secret unlock code:
1. Open `src/app/page.tsx`.
2. Locate line 18: `const ENIGMA_PROTOCOL_KEY = "777";`.
3. Change `"777"` to your desired numeric code.

## 📱 Mobile Installation Instructions

To install this as a "hidden" app on your mobile device:

### For iOS (Safari)
1. Navigate to your hosted app URL in Safari.
2. Tap the **Share** button (square with an upward arrow).
3. Scroll down and select **"Add to Home Screen"**.
4. Name it "Calculator" or similar.
5. The app will now appear on your home screen and open without any browser bars, looking like a native system app.

### For Android (Chrome)
1. Navigate to your hosted app URL in Chrome.
2. Tap the **Three Dots** (menu) in the top right corner.
3. Select **"Install app"** or **"Add to Home Screen"**.
4. Confirm the installation.
5. Access it directly from your app drawer.

## 🛠 Admin Setup
Since registration is disabled in the app for security:
1. Go to your **Firebase Console**.
2. Navigate to **Authentication** > **Users**.
3. Click **"Add User"** to manually create credentials for authorized agents.
