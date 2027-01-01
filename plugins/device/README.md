# Device

Rebuild your app. [Platform support](/plugin-platforms)

## Usage

Inside a running SurfacePHP app:

```php
use Surface\Device\Device;

$device = Device::info();
echo $device['platform'], ' / ', $device['architecture'];
```

<details>
<summary>API notes and limitations</summary>

The result contains `platform`, `architecture` and `family`.
The SDK's `tests/apple-callbacks.php --package device` runs the synchronous
iOS entry point and checks the JSON result, invalid inputs and retry.
The SurfacePHP host and a matching prebuilt native plugin library are
required when running the application. SurfacePHP packaging discovers the
plugin through Composer's installed metadata.

</details>

## Platforms and migration

Android, Linux, Windows, macOS and iOS report the running client's platform.
In a preview session that can differ from the PHP worker's platform. `info()`
remains synchronous in 1.0.0. Rebuild the app with the matching native
library and CPU architecture. If loading fails, check `surface check .` and
the packaged plugin list. Plain PHP has no native host. The SDK's
`examples/device` uses the values in a visible window.
