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

## 🛠 Firebase Setup (Spark Free Plan)

This app uses environment variables for configuration. To fix the "invalid-api-key" error, follow these steps:

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Create a new project (select the **Spark/Free** plan).
3. Register a "Web App" in your project settings.
4. Create a file named `.env` in the root directory of this project.
5. Copy your SDK configuration values into the `.env` file using this format:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

**Note:** After creating the `.env` file, you must restart your development server for the changes to take effect.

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
