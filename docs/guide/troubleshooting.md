# Troubleshooting

Start with `surface --version` and `surface check hello`, substituting your
project directory. If a fresh starter works, compare its entry point and
Composer configuration with yours before reinstalling the SDK.

## The shell cannot find Surface

Try `~/.local/bin/surface --version` on Linux or macOS. If it works, add
`~/.local/bin` to `PATH` and restart the shell. On Windows run
`Get-Command surface -All` and check the extracted launcher's directory.
For Composer installations, use `composer global config bin-dir --absolute`.

## Studio does not open

If `surface studio` is unknown, check `surface --version` and the launcher
path. Download the [SDK with Studio](/studio#install) and run its launcher
from the extracted folder. A global Composer command may point elsewhere.

If the server starts but the browser stays closed, open
[127.0.0.1:8731](http://127.0.0.1:8731/). Closing the tab leaves the server
running. Stop it with **Ctrl+C** in the original terminal before restarting.

If a build stays queued, stop any active **Run locally** or **Surface Go**
task. For remote builds, check that the workflow exists on both the default
and selected branches. See [GitHub Actions setup](/wiki/Surface-Studio#build-on-github-actions).

## PHP cannot load a class

- **`Surface\App`**: run `surface run .` from the project, not `php app.php`.
  Check the `SURFACE_AUTOLOAD` line in the [bootstrap](/guide/project).
- **Plugin class**: run `composer show` inside the project. Restore dependencies
  with `composer install` and load `vendor/autoload.php` after the SDK.
- **Missing path repository**: restore `.surface/packages` from the matching
  SDK. A lock file records package versions, not the contents of local paths.

## A button stops working

Check for duplicate IDs, a disabled button, or a callback invoked during
render. Use `fn () => $nav->pop()` or `$nav->pop(...)`, not `$nav->pop()`.
If an action targets the wrong row after deleting an item, use
[stable IDs](/guide/lists) instead of array offsets.

## Changes disappear or old values return

Create signals outside the render closure. To isolate live reload, stop the
watcher and run `surface run . --no-reload`. Use a unique reload key for
each value, `key: false` for transient data, and [Storage](/guide/storage)
for values that must survive a restart.

## A window is blank

For Linux Native, compare `surface run . --disable-gpu` with a normal launch.
For Web Mode, run `surface check .`, verify the front controller and rebuild
frontend assets. An HTTP 200 alone cannot tell you whether JavaScript loaded.
Standalone Linux Web Mode needs GTK 3 and WebKitGTK 4.1; Hybrid uses GTK 4
and WebKitGTK 6.0.

## Surface Go cannot connect

Over USB, check `adb devices`, repeat `adb reverse tcp:8765 tcp:8765` and
use the current pairing token. Over Wi-Fi, use the computer's LAN address
and check whether the network isolates clients. See [pairing](/wiki/Surface-Go).

## A build fails or a plugin is missing

Choose a new output path outside the project. Check that the package is
installed locally and the target supports the operation. Rebuild after a
plugin change. A successful preview does not prove the standalone package
contains the same native implementation.

If the problem persists, [open an SDK issue](https://github.com/SurfacePHP/surface/issues)
with the SDK version, OS and architecture, command, first error and smallest
reproducing project. Remove pairing tokens and credentials from logs.
