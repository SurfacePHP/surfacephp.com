# Surface Go

Surface Go includes a fixed set of plugins. If your app needs its own
native dependencies, permissions or app ID, use [Surface Dev Client](/dev-client).

[Download Surface Go](/go) on an Android device. On your computer, install
the [SDK](/guide/install) and open a [native project](/wiki/Getting-Started).
For iOS, download the [Simulator ZIP](/go), extract it and drag the `.app`
onto a running Xcode simulator. Start `surface go .` on the Mac and enter
`127.0.0.1:8765` and the printed token manually. The ZIP is for the simulator only.

Use the [Surface Go panel in Studio](./Surface-Studio.md#run-your-first-project)
or run the commands below **inside the project directory**.

## Pair over USB

Enable USB debugging, connect the phone, and accept the debugging prompt.
`adb devices` should report the phone as `device`, not `unauthorized`.

```sh
adb reverse tcp:8765 tcp:8765
surface go .
```

Scan the pairing QR code or enter `http://127.0.0.1:8765` and the printed
pairing token on the phone.
Keep the terminal running. If you disconnect the cable, repeat `adb reverse`
after reconnecting.

## Pair over Wi-Fi

Connect both devices to the same trusted network. Replace the example IP
with the computer's LAN address:

```sh
surface go . --host 192.168.1.20
```

Scan the new QR code or enter the address and token printed by the CLI.
`127.0.0.1` on the phone refers to the phone itself without USB forwarding.

## Check live reload

Change a visible `Text` label in `app.php` and save. The phone renders native NSH snapshots
and sends UI events back to the persistent PHP worker on the computer.
Source changes reload the PHP worker and preserve compatible Signal values
without rebuilding or reinstalling the preview APK.

## Plugins and limitations

Surface Go includes recent projects, theme settings and 23 Android
plugins, including `surfacephp/qr-scanner`, and 10 NSH feature packages.
Install any PHP APIs you use in the project on the development computer.
PHP workers execute on the development
computer, while the phone renders the UI and performs supported native
plugin operations. Plugins with additional native code require a new
client build. Local project assets are not yet transported to the client.
Connections are token-authenticated but unencrypted; use USB or a trusted
local network.

### Compatibility in development builds

The SDK chooses a shared preview protocol from `Surface-Preview-Protocol`
and returns `Surface-SDK-Version`. Clients advertise optional renderer
features with `Surface-Preview-Features`. Protocol 1 clients without that
header can still preview apps that do not request the new APIs.
If a snapshot needs unavailable screen, window, accessibility or navigation
features, the preview names the missing API and asks for a client update.
The server retains undelivered startup calls until a compatible client
connects or the source changes. Returning Home resets window overrides
requested by the preview, including brightness and privacy shielding.
This check also runs after edits. An HTTP 426 means there is no shared
protocol version. Update the SDK and Surface Go, then pair again.

The desktop terminal identifies failing plugin operations and window
commands without logging their arguments. A supported API may still
be unavailable on a specific device or OS.

## iOS development build

From a source checkout with the Go and plugin submodules, on macOS with
Xcode and the simulator PHP runtime built:

```sh
bash apps/surface-go/build-ios.sh aarch64-apple-ios-sim
```

The iOS-only Apple workflow also stages `SurfaceGo.app.zip` for simulator
testing. Use manual pairing on a simulator without a camera. On a device,
use the development machine's LAN address. The build includes the PHP
packages and requires all 23 static mobile plugin backends. See the
[iOS operation limits](../../platform/apple/plugins/README.md) before
testing hardware features. Signing a device build requires an
Apple identity and matching provisioning profile.

See [Surface Go](https://github.com/SurfacePHP/go) for build instructions.
