# Share

Rebuild your app. [Platform support](/plugin-platforms)

## Usage

From a Share button, let the user choose where to send a link:

```php
use Surface\Share\Share;

$share = Share::text('https://github.com/SurfacePHP/surface');
```

To wait for the selection:

```php
Share::chooseText('SurfacePHP')->then(
    static fn(?string $target) => print($target ?? 'Cancelled'),
    static fn(Throwable $error) => error_log($error->getMessage()),
);
```

`chooseFiles([$path])` follows the same contract. Android reports the chosen
package, iOS reports the completed activity type and macOS reports the localized
service title. Cancellation or a missing selection returns `null`. A target
does not prove delivery. Never infer a person or account from this value.
The Android, iOS and macOS choosers time out after four minutes. `chooseText` accepts a
nonempty UTF-8 message of at most 16 KiB. Invalid paths or text throw
`InvalidArgumentException`; handle platform errors via the failure callback.

<details>
<summary>API notes and limitations</summary>

Invoke from a Share button or other explicit user action. The method opens
Android's system chooser with an `ACTION_SEND` intent for `text/plain`. It
returns a `Surface\NativeRequest`; use `then()` for completion, or `poll()`
and `result()` without blocking the UI. A successful value of `true` means the chooser
was launched; it does not indicate whether the user shared or canceled.

`Share::files([$path, $otherPath])` accepts 1–32 absolute paths under the
Android app's files or cache directory. The chooser grants temporary read
access to the selected recipient. Keep files available until the recipient
has finished reading them. Android API 33+ requires no storage permission.

</details>

## Desktop support

Linux opens the default email composer via xdg-email with text or attachments. Windows opens a mailto draft for text or a Simple MAPI dialog for attachments (requires a compatible mail client). The user chooses the recipient and confirms sending. No delivery receipt.

## Migration

Keep `text()` and `files()` for launch results, including on Windows and Linux
where neither mail composer exposes a share target. Both `choose*` calls fail
explicitly there. Rebuild the host to use chooser results on Android, iOS or
macOS. Use readable app-private files on iOS and absolute paths on desktop.
On Apple platforms only one picker can be active at a time. iOS discards
late responses after backgrounding and returns `null` for an interrupted
selection. On macOS, closing the host rejects a pending choice. If a timeout
occurs, check the target app before trying again. The SDK's
`tests/apple-callbacks.php --package share` exercises presentation failures,
attachments, cancellation, expiry and delayed replies with test providers.
