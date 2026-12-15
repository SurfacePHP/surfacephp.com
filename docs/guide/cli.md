# CLI commands

This reference follows `surface --help` from Linux SDK 0.4.0. Run it locally
to check which targets your launcher supports. In the examples, `hello` is a
project directory; use `.` when already inside it.

## Create or import

| Command | Result |
| --- | --- |
| `surface init hello` | Choose a template interactively |
| `surface init hello --native` | Create a PHP component tree |
| `surface new hello` | Create a native starter directly |
| `surface init hello --web` | Start a Web Mode project |
| `surface init hello --hybrid` | Create a native shell and web entry point |
| `surface wrap site --prepare` | Generate web configuration without launching |

For an existing frontend, add `--build-assets` to `wrap` to run the npm
build. Check the [Web Mode prerequisites](/guide/web) first.

## Run and inspect

```sh
surface run hello
surface run hello --no-reload
surface check hello
surface --nsh-api > native-api.json
```

Run each separately. The first watches source files. The second starts a
single session. `check` is a [headless smoke test](/guide/testing).
`--nsh-api` prints the installed runtime catalog, independent of your project.
On Linux, `--disable-gpu` selects software rendering for native `run` or `build`.

## Preview or deploy to Android

| Command | Where PHP runs |
| --- | --- |
| `surface go hello --port 8765` | Computer, with a paired Surface Go client |
| `surface go hello --host 192.168.1.20` | Computer, bound to the specified local address |
| `surface run hello --platform android --device emulator-5554` | Android target selected by ADB serial |

Use `adb devices` to find a serial. Direct deployment needs the
[Android build toolchain](/guide/build#build-for-android).

## Package

```sh
surface build hello hello.surface
surface build hello hello.apk --platform android
```

The first command produces a Linux directory. Use `--format` to choose a
[Linux package](/guide/build#choose-a-linux-package). The second targets Android.

## Manage the SDK

| Command | Purpose |
| --- | --- |
| `surface --version` | Print the active version |
| `surface update --check` | Check for a release without installing |
| `surface update` | Install an available update |
| `surface update --rollback` | Restore the previous SDK when available |

After an update, rerun `surface check` before rebuilding a distributable.
