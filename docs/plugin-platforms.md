# Plugin platform support

<script setup>
import PlatformMatrix from './.vitepress/PlatformMatrix.vue'
</script>

Select a platform to filter the [catalog](/catalog) or open any of the 100
packages for examples. **Yes** means at least one operation is implemented
for that target, including portable PHP APIs. A dash means unavailable or
undocumented. iOS includes iPadOS where supported. The tvOS column covers
individual backends; the 1.0.0 kits target Android, iOS, Linux, Windows and macOS.

<PlatformMatrix />

## Operation details

Platform coverage varies by operation. For example, [QR Scanner](/plugins/qr-scanner)
uses a camera on mobile and an image picker on desktop. [Photos](/plugins/photos)
can select files on desktop without exposing a mobile photo library.
[Haptics](/plugins/haptics) requires compatible hardware.

The full kits include native desktop libraries for the main catalog.
Check each [extra package](/catalog?collection=extra) for companion libraries,
provider setup and custom build instructions. On mobile, rebuild the app
or [Dev Client](/wiki/Dev-Client) after changing native dependencies,
permissions or entitlements. The stock [Go bundle](/catalog?collection=go)
contains 33 packages.

Android and iOS native PHP include ZIP, zlib, Filter and OpenSSL in 1.0.0.
Rebuild older hosts before using [Archive](/plugins/archive) and
[WebSocket](/plugins/websocket). See the [mobile runtime notes](https://github.com/SurfacePHP/surface/blob/v1.0.0/docs/plugin-platforms.md)
and [Apple backend matrix](https://github.com/SurfacePHP/surface/blob/v1.0.0/platform/apple/plugins/README.md).

### Package probes

Simulator, emulator and synthetic provider checks cover selected paths.
Test real devices, account permissions, payment providers and store signing
separately. A successful handoff to a system dialog does not confirm that
the user saved a record or completed a payment.

## Build

Follow the [installation guide](/guide/plugins), then [build your app](/guide/build).
For source builds, see the [SDK platform checks](https://github.com/SurfacePHP/surface/blob/v1.0.0/docs/plugin-platforms.md#package-probes).
