# Terminal

Rebuild with a SurfacePHP SDK that supports `terminal`.

## Usage

Add this view to your component tree. It does not start a shell.

```php
use Surface\Terminal\Terminal;

$console = Terminal::view('console');
```

<details>
<summary>API notes and limitations</summary>

Write output with Terminal::write after mounting. Connect onData to your own input handler. This view does not spawn a shell.

</details>

## Platforms and migration

Use a native host built with `terminal` on Linux, Android, Windows, macOS
or iOS. In 1.0.0 keep the same view ID and wait for the view to mount.
The `onResize` payload reports `cols` and `rows`. `onData` supplies the
input string in `data`. Echoing input is up to your application.
`text()` includes blank rows and scrollback; `reset()` clears both.
Ref callbacks take a result and an error. Stop writing after the view
is removed and handle any pending error. The SDK's
`tests/runtime/android-features/app.php` shows keyboard focus, input and
an output reset without starting a process.
