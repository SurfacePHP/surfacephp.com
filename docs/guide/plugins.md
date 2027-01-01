# Install a plugin

The [100-plugin catalog](/catalog) covers two sources. Check the
[platform matrix](/plugin-platforms) and each package's requirements.
Dev Client is a separate development package.

## Main catalog

Install the [full SDK kit](/guide/install#choose-a-build). It contains
[84 plugins](/catalog?collection=main): 50 built into the SDK source tree
and 34 from separate repositories. Select only the packages your app needs.

If you used the online installer, point the CLI at the extracted full kit
containing `START-HERE.md`, `catalog/` and the native libraries.
Replace the example path with your own:

```sh
export SURFACE_LOCAL_RELEASE="/absolute/path/to/SurfacePHP-1.0.0"
```

```powershell
$env:SURFACE_LOCAL_RELEASE = 'C:\SurfacePHP-1.0.0'
```

For mirrors, the [main catalog ZIP](https://github.com/SurfacePHP/surface/releases/download/v1.0.0/SurfacePHP-catalog-main-1.0.0.zip)
contains Composer packages only. Keep the full kit for native builds.

## Add the package

This example reads the host architecture with [Device](/plugins/device):

```sh
surface new device-demo
cd device-demo
surface plugin list
surface plugin add device
```

Commit `composer.json` and `composer.lock`. On a fresh checkout of a managed
project, use `surface plugin sync` to restore the selected packages.

## Extra catalog

For [16 more plugins](/catalog?collection=extra), including Stripe, Firebase,
SQLite and Passkeys, keep the main kit configured. Download the
[extra catalog ZIP](https://github.com/SurfacePHP/surface/releases/download/v1.0.0/SurfacePHP-catalog-extra-1.0.0.zip),
check it against [SHA256SUMS](https://github.com/SurfacePHP/surface/releases/download/v1.0.0/SHA256SUMS)
and extract it **separately**. Use the absolute path of the directory
containing `catalog.json`. The digest below is for that file inside the 1.0.0 archive.

```sh
export SURFACE_PLUGIN_CATALOG="/absolute/path/to/extra/catalog"
export SURFACE_PLUGIN_CATALOG_SHA256=2288211db49a83ab6d56814381bc586e69f41ae1db18be4a2c187ee5971df701
```

```powershell
$env:SURFACE_PLUGIN_CATALOG = 'C:\SurfacePHP-extra\catalog'
$env:SURFACE_PLUGIN_CATALOG_SHA256 = '2288211db49a83ab6d56814381bc586e69f41ae1db18be4a2c187ee5971df701'
```

Run `surface plugin list`, then `surface plugin add sqlite` in your project.
Launch `surface studio` from the same shell to use the same catalogs.
Some plugins need additional platform libraries, accounts or signing.
Read the package notes before building.

## Update a project

Back up the app and lock file. With the matching kit and catalogs configured:

```sh
surface plugin update --dry-run
```

Review the plan, then run `surface plugin update`. Rebuild native exports
and custom clients. SDK rollback leaves the project's dependency pins in place.
For an existing Composer-managed vendor tree, follow the
[migration guide](https://github.com/SurfacePHP/surface/blob/v1.0.0/docs/migration-1.0.md#choose-the-projects-dependency-workflow).

## Read device information

The generated app loads the SDK first and Composer second. A native plugin
also needs a compatible host implementation, so run this through SurfacePHP.

```php [app.php]
<?php
require getenv('SURFACE_AUTOLOAD');
require __DIR__ . '/vendor/autoload.php';

use Surface\{App, Column, Text};
use Surface\Device\Device;

$device = Device::info();
App::run(new Column('device', [
    new Text('os', 'Platform: ' . $device['platform']),
    new Text('cpu', 'Architecture: ' . $device['architecture']),
], spacing: 12, padding: 24), title: 'Device');
```

Run `surface run .`. Expect two labels. If PHP cannot find `Device`, check
the project's `vendor/autoload.php`. If the class loads but the operation
is unavailable, check the platform library and rebuild the app.

## Asynchronous operations

Unlike `Device::info()`, operations such as [Camera capture](/plugins/camera)
can wait for a user or OS response. Start them in a button handler, use
`then()` for success and failure, and update a signal when they complete.
Handle cancellation separately from failure. Do not start a request inside
the render closure; every render would start it again.

## Ship the change

Packaging reads installed Composer metadata to select native libraries.
Select multiple platforms in the [catalog](/catalog) to find plugins targeting
all of them. Check the [platform matrix](/plugin-platforms) for availability
and limitations before installing.

Rebuild after adding or removing a plugin. [Surface Go](/wiki/Surface-Go)
includes a fixed set of native implementations; installing a PHP package
cannot add a missing native library to an existing APK.
For a custom set of native plugins, use [Surface Dev Client](/dev-client).

Browse [all plugins](/catalog) or read the [plugin author guide](/plugins).
