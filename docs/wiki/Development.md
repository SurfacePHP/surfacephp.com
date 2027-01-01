# Development

The SDK uses Symfony DependencyInjection 8.2 (PSR-11), Monolog (PSR-3), Guzzle (PSR-18),
League Event (PSR-14), and Flysystem's local storage adapter. SurfacePHP
retains its existing public APIs and atomic, app-private storage writes.
Applications can supply their own PSR container, logger, event dispatcher and
preview HTTP client without depending on a PHP framework.

Source SDK builds require PHP 8.4.1+ and Composer; production SDKs and packaged apps
include the locked runtime dependencies, without PHPUnit or Composer.

Use Symfony's standalone `ContainerBuilder` to configure services,
aliases and autowiring, then compile it and pass it to `App::setContainer()`.
`App::container()` exposes the PSR-11 interface. The former custom
`Surface\Container` API has been removed in the developer preview.

## Development

Requires Rust, Composer, a C compiler, GTK 4 and WebKitGTK 6.0 on Linux, and a
matching PHP development build with Embed SAPI enabled (`libphp.so`).

```sh
git clone --branch v1.0.0 --recurse-submodules https://github.com/SurfacePHP/surface.git
cd surface
composer install
composer test
composer analyze
composer lint
composer format
composer fix
PHP_CONFIG=/path/to/php-config PHP_LIB_DIR=/path/to/lib bash scripts/cargo-linux.sh build
LD_LIBRARY_PATH=/path/to/lib target/debug/surface --check examples/counter.php
LD_LIBRARY_PATH=/path/to/lib target/debug/surface examples/counter.php
LD_LIBRARY_PATH=/path/to/lib target/debug/surface --nsh-api
```

The SDK pins 34 plugin repositories and Surface Go as submodules.
Another 50 plugins live under `packages/`. After updating the checkout,
run `git submodule update --init --recursive`.

Mago provides static analysis, linting and PER-CS formatting.
`composer analyze` checks SDK types, `composer lint` checks code
and formatting, `composer format` rewrites formatting, and
`composer fix` applies safe lint fixes and formats the code.
`composer check` also runs PHPUnit.

The build-time dependencies are for engine contributors. Prebuilt SDKs
can run without an installed PHP interpreter or Rust toolchain.

## Verification

GitHub Actions runs the PHP checks on pushes and pull requests. Native SDK
verification runs on relevant pull requests or manually from the Actions tab:

| Workflow | Checks and artifacts |
| --- | --- |
| PHP tests | PHP 8.4/8.5, PHPUnit, Mago |
| Native SDK verification | Linux Rust tests, Xvfb, installer and standalone Web Mode bundle; Linux and Windows native windows, CLI and SDK archives |
| Apple native SDK smoke | macOS native window and iOS simulator smoke; macOS SDK archive |
| Android native verification | Both Android ABIs, emulator touch and lifecycle tests; optional Surface Go pairing and reload |

For published SDK archives and the acceptance runs for 1.0.0, see
[verification and limits](https://github.com/SurfacePHP/surface/releases/tag/v1.0.0).
The [plugin catalog](/catalog) includes links to the matching source revisions.

### Testing a release locally

Install a [full kit](/guide/install) into a fresh directory and use a copy of
your app. Check `surface --version`, `surface --nsh-api` and `surface check .`.
Review the [migration guide](https://github.com/SurfacePHP/surface/blob/v1.0.0/docs/migration-1.0.md)
before testing plugin updates and rollback.
