# Shortcuts

Rebuild your Android app (API 33+).

On iOS the development backend provides up to four dynamic Home Screen
quick actions. `take()` consumes the launch or resume action. `pin()` returns false.
`set()` returns `false` when all four slots are used by other IDs. Handle a
rejection if the system fails to apply a change. The SDK's
`tests/apple-callbacks.php --package shortcuts` exercises the scene delegate,
replacement, removal and repeated consumption.

## Usage

Add a shortcut, then use `take()` on startup or resume to read the selected ID:

```php
use Surface\Shortcuts\Shortcuts;

$shortcut = Shortcuts::set('compose', 'New message');
```

<details>
<summary>API notes and limitations</summary>

Dynamic launcher shortcuts. set adds or updates one shortcut. take returns the launch ID once or null; treat it as untrusted input. Check on startup and resume. Launcher limits and rate limits apply.

- `Shortcuts::set(string $id, string $label)`
- `Shortcuts::pin(string $id, string $label)` requests a home screen icon from a user action. `true` means the launcher accepted the request, not that the user approved it. To remove a pinned icon use the launcher; `remove` and `ids` apply to dynamic shortcuts only.
- `Shortcuts::remove(string $id)`
- `Shortcuts::ids()`
- `Shortcuts::take()`

</details>

## Desktop support

Packaged desktop apps: `set()` creates an XDG launcher, Windows Start Menu
link or macOS `.command` under `~/Applications`. Use a unique `SURFACE_APP_ID`.
IDs use up to 64 ASCII letters, digits, `_` or `-`. `take()` reads the
process launch once. Desktop `pin()` returns `false`.

## Migration to 1.0.0

Keep IDs stable and recreate desktop launchers after moving an application.
Blank identifiers or labels fail in PHP. Handle missing launcher support,
OS limits and rejected requests before showing a success message. The SDK's
`tests/android-actions.php` updates an existing shortcut, cancels and accepts
pin requests, launches the icon and checks one-time ID consumption.
