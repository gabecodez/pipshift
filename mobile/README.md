# Pipshift mobile previews

The Android and iOS targets bundle the same office, fonts and WebGL renderer as the desktop app. They start with an offline demo. The website and its GitHub requests are excluded. Use a device with WebGL 2 and a current system web view. Voice availability depends on the device's speech APIs.

## Build

Use Node 24. Run these commands at the repository root.

```sh
npm ci
npm ci --prefix mobile
npm run web --prefix mobile
```

The last command produces an offline preview in `mobile/www`. To test in a browser, serve it with `python3 -m http.server 8081 -b 127.0.0.1 -d mobile/www`. Each native command below rebuilds these assets and generates or syncs a project. The generated directories are ignored by Git. Make durable changes in `prepare.mjs`, the app entry point, the configuration and the shared source.

### Android

Install JDK 21, Android SDK 36 and set ANDROID_HOME to your SDK directory.

```sh
npm run android --prefix mobile
cd mobile/android
./gradlew assembleDebug bundleRelease
```

The test APK and unsigned release bundle are in `app/build/outputs`. The APK uses a development signing key. Use Android Studio to run on a test device.

### iPhone and iPad

On macOS with Xcode and an installed simulator, run these commands.

```sh
npm run ios --prefix mobile
open mobile/ios/App/App.xcodeproj
```

Run the App scheme on a simulator. A device build needs your own signing team. The manual [Mobile previews workflow](../.github/workflows/mobile.yml) builds both platforms, creates temporary test artifacts and captures the iPhone simulator. It does not submit to either store.

## Live office

Use a trusted HTTPS service implementing [Pipshift's API](../README.md#http-and-cloud-integration). Configure CORS for the app origins `https://localhost` (Android) and `capacitor://localhost` (iOS), with OPTIONS, GET, POST, Authorization and Content-Type. Validate bearer tokens on the server. The mobile client rejects HTTP. Leave the Python loopback server bound to the computer. A compatible adapter is required to connect from a phone.

Verify that a test agent appears, gets a help reply and can receive messages if enabled. Background the app and return, then select **Live office → Return to demo**. Check both orientations, touch controls, keyboard entry, and the Android back button before release.
