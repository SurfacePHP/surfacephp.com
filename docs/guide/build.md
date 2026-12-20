# Build & distribute

For a graphical workflow, [build a ZIP locally](/wiki/Surface-Studio#build-a-desktop-zip)
or [build for another OS on GitHub Actions](/wiki/Surface-Studio#build-on-github-actions)
from Surface Studio.

The commands below use the Linux x64 SDK. Start in the directory containing
the [counter project](/wiki/Getting-Started). Install any locked Composer
dependencies in the app before packaging it.

## Build a portable directory

```sh
surface check hello
surface build hello counter.surface --without-webview
./counter.surface/surface
```

The output is a **directory**. Distribute the whole directory with executable
permissions preserved. The launcher depends on files beside it. The destination
must be outside the project and must not exist. Choose a new output name for
the next build.

`--without-webview` is for native-only apps. For [Web Mode](/guide/web),
[Hybrid](/wiki/Hybrid) or a native app embedding web content, leave it out.
Test on a clean machine with the target system libraries installed.

## Choose a Linux package

| Format | When to choose it |
| --- | --- |
| `bundle` | Inspect files or test the launcher before packaging |
| `appimage` | Distribute a single executable file |
| `deb` / `rpm` | Integrate with a distribution's package manager |
| `pacman` | Target Arch-based systems |
| `flatpak` | Ship with a sandbox and explicit permissions |

Set a stable reverse-domain ID, a human-readable label and a version before
building. For example, on a host with Debian packaging tools:

```sh
export SURFACE_APP_ID=org.example.counter
export SURFACE_APP_LABEL=Counter
export SURFACE_APP_VERSION=1.0.0
surface build hello counter.deb --format deb
```

Package formats require additional host tools. If packaging fails, build a
plain bundle first to separate app failures from missing packaging tools.

## Build for Android

For a quick preview use [Surface Go](/wiki/Surface-Go). For an independent
APK you need an SDK with the Android template or a configured
[source build](https://github.com/SurfacePHP/surface/tree/main/platform/android).
The Linux x64 0.4.0 ZIP alone does not include that template.

With the template, JDK 21 and Android SDK 36 configured:

```sh
export SURFACE_ANDROID_APP_ID=org.example.counter
export SURFACE_ANDROID_LABEL=Counter
surface build hello counter.apk --platform android
adb devices
adb install -r counter.apk
```

Use your own ID before the first release. Test launch without the development
machine connected, background and resume, rotation, permissions and offline
behavior. Keep your release signing identity for upgrades; a debug-signed
APK is for testing.

## Verify an upgrade

Install the previous version, save a preference, then install the new version
over it. Check that the preference survives and that any new plugin works in
the packaged app. The development runner can expose features that a minimal
bundle does not include. See [optional runtime features](/plugins#optional-runtime-features).
