---
title: Surface Dev Client
description: Connect the Surface Dev Client app to your PHP project over USB or Wi-Fi, check installed plugins and troubleshoot live reload on Android and iOS.
---

# Surface Dev Client

[Surface Go](/go) lets you preview PHP with a fixed set of native plugins.
Use [Dev Client](/dev-client) when you need to add a native library, register
your own app ID or test permissions specific to your project.

The launcher runs on the device. PHP, Composer and the preview server run on
your computer. A path returned by the device refers to its filesystem.
The launcher does not copy your project files or assets to the phone.

## Android quick start

Download the [development-signed Android APK](/dev-client) for Android 13+
and [pair your device](#pair-your-device). The 1.0.0 example includes
Device, Force Update and QR Scanner. Use a trusted network.

## iOS Simulator quick start

For a ready-made Simulator ZIP, use [Surface Go](/go). For a custom client,
install the package below, then [build on macOS](#ios-on-macos).
The Dev Client 1.0.0 release provides a prebuilt APK for Android only.

## Requirements

- A native [SurfacePHP project](./Getting-Started.md) and the [full SDK kit](/guide/install).
- Linux with the [Android toolchain](https://github.com/SurfacePHP/surface/tree/v1.0.0/platform/android)
  or macOS with [Xcode and the Apple toolchain](https://github.com/SurfacePHP/surface/tree/v1.0.0/platform/apple).
  Windows can host the preview server.

## Install in your project

In the folder containing `app.php`, install the launcher and optional QR scanner:

```sh
surface plugin add dev-client qr-scanner
```

Add the [plugins](/catalog) your project needs and complete their platform
configuration. Use a separate development ID, signing key and test account.
Register the development ID and certificate with any providers you use.

## Android on Linux

Enable USB debugging, connect your device and accept the debugging prompt.
Check that `adb devices` lists it as `device`. Replace the example ID and label:

```sh
export SURFACE_ANDROID_APP_ID=dev.example.atlas
export SURFACE_ANDROID_LABEL=Atlas
surface check . --platform android
surface build --dev . ../atlas-dev.apk --platform android
adb install -r ../atlas-dev.apk
adb reverse tcp:8765 tcp:8765
surface dev .
```

Open **Atlas (Dev)**. The Android development build produces a debug APK.
Repeat `adb reverse` after reconnecting the cable.

## iOS on macOS

Start an arm64 simulator and build the launcher:

```sh
export SURFACE_APPLE_APP_ID=dev.example.atlas
export SURFACE_APPLE_LABEL=Atlas
surface check . --platform ios
surface build --dev . --platform ios
```

Drag the `.app` from `dist/ios-dev/<target>/` onto the simulator.
Run `surface dev .` on the Mac and use manual pairing.
For a physical device, set `SURFACE_IOS_TARGET=aarch64-apple-ios` before
building and configure development signing, provisioning and entitlements.

## Pair your device

1. Leave `surface dev .` running. It starts the same server as `surface go .`.
2. Choose **Enter server manually**. For Android USB or the simulator, enter
   `http://127.0.0.1:8765` and the token printed in the terminal. Alternatively,
   install `qrencode` on the computer and choose **Scan QR code** in a build
   that includes the scanner.
3. Review the address and tap **Connect**. Change a label in `app.php` and
   save. The native view should update without reinstalling.
4. Use **Home** to disconnect and clear the token. Restarting the server
   generates a new token.

For Wi-Fi, substitute the computer's private IPv4 address:

```sh
surface dev . --host 192.168.1.10 --port 8765
```

Pair only with trusted servers. Preview traffic uses HTTP and can expose
tokens, input and plugin results on the network. Prefer USB or the simulator.

## When to rebuild

| Change | Action |
| --- | --- |
| PHP logic or labels | Save the file with the server running |
| Server restarted | Pair with the new token |
| Native package added, removed or updated | Rebuild and reinstall |
| App ID, permissions, platform settings or allowed operations | Rebuild and reinstall |

Open **Native plugins** to inspect the installed build. For custom plugins,
declare allowed asynchronous `Native::request()` operations in your app's
`composer.json`, using the plugin ID from `extra.surfacephp.plugin`:

```json
{
  "extra": {
    "surfacephp": {
      "devClient": {
        "my_sensor": ["read", "status"],
        "secure_storage": []
      }
    }
  }
}
```

Each list replaces the defaults for that plugin. An empty list disables
remote operations. Unknown plugins start with none. `poll` is reserved.

Never distribute a development client. Test release behavior in a
[standalone build](/guide/build). `--dev` and `--release` are mutually exclusive.
