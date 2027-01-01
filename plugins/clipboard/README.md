# Clipboard

Rebuild your app. [Platform support](/plugin-platforms)

## Usage

In a Paste button handler, handle an empty clipboard:

```php
use Surface\Clipboard\Clipboard;

Clipboard::readText()->then(function (?string $text): void {
    echo $text ?? 'No text to paste';
});
```

<details>
<summary>API notes and limitations</summary>

Use `Clipboard::writeText('Hello')` in a Copy button handler.

Call these methods only in response to explicit user actions, such as Copy
and Paste buttons. Each returns a `Surface\NativeRequest`; use `then()` for
completion, or `poll()` and `result()` without blocking the UI. Successful writes return
`true`; successful reads return a string or `null` when Android exposes no
plain text. Android restricts clipboard access to eligible focused apps;
unfocused or rejected operations fail, and Android may return no clip when
access is restricted. This plugin never polls the system clipboard, coerces
URI content, or reads in the background.

Android API 33+ is supported through `ClipboardManager` without additional
permissions. The Composer metadata enables native source packaging.

</details>

## Platforms and migration

The 1.0.0 API keeps `readText()` and `writeText()` asynchronous. Read
from a focused window with a user gesture. An empty string is valid text;
an absent text clip returns `null`. Handle an unavailable clipboard or a
write failure through the error callback. Avoid embedded NUL characters.

Linux needs `wl-clipboard` on Wayland or `xclip` on X11. Windows uses the
Unicode clipboard, macOS uses NSPasteboard and iOS uses UIPasteboard.
Rebuild macOS clients to dispatch AppKit calls from the PHP worker and
collect the result through `NativeRequest`.
Other apps can hold the Windows clipboard temporarily; iOS can ask the
user before pasting. The SDK's `tests/android-actions.php` reads and
replaces a Unicode clip from another foreground process.
