# CLI commands

Run `surface --help` locally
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

## Surface Studio

| Command | Result |
| --- | --- |
| `surface studio` | Start the local dashboard and open it in your browser |
| `surface studio --no-open` | Start the server without opening a browser |

Use an [SDK with Studio](/studio#install). See [Surface Studio](/wiki/Surface-Studio)
to import a project, follow a build or configure MCP.

## Development builds

With a [compatible SDK](/wiki/Dev-Client), run `surface build --dev . --platform android`
on Linux or `surface build --dev . --platform ios` on macOS. Install the
result on your test device or simulator. `surface dev .` starts the same
preview server as `surface go .`.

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

## Manage plugins

Run these inside a project with [the catalogs configured](/guide/plugins).

| Command | Purpose |
| --- | --- |
| `surface plugin list` | List packages in the active catalogs |
| `surface plugin add device clipboard` | Install selected packages |
| `surface plugin remove clipboard` | Remove a managed dependency |
| `surface plugin sync` | Restore packages from the lock file |
| `surface plugin update --dry-run` | Review version changes |
| `surface plugin update` | Apply updates after backing up the project |

## Manage the SDK

| Command | Purpose |
| --- | --- |
| `surface --version` | Print the active version |
| `surface upgrade --check` | Check for a release without installing |
| `surface upgrade` | Update the standalone SDK and bundled Studio |
| `surface upgrade --rollback` | Restore the previous SDK when available |

After an update, rerun `surface check` before rebuilding a distributable.
