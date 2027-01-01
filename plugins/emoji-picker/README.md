# Emoji Picker

Rebuild with a SurfacePHP SDK that supports `emoji-picker`.

## Usage

Add the picker to your component tree and inspect the selection payload:

```php
use Surface\EmojiPicker\EmojiPicker;

$picker = EmojiPicker::view('reaction', onSelect: static function ($selection): void {
    print_r($selection);
});
```

<details>
<summary>API notes and limitations</summary>

The select handler receives the native selection payload. Set searchable to false to hide search.

</details>

## Platforms and migration

On Linux, Android, Windows, macOS and iOS rebuild the native host with
`emoji-picker`. Keep the same handlers in 1.0.0. Read the selected
string from `$selection['emoji']`; it can contain several Unicode code
points. On cancellation leave the previous selection unchanged. Rendering
depends on the system emoji font. If the view is missing, check the host's
feature list. The SDK's `tests/android-features.php` taps the first cell
and verifies the Unicode value sent to PHP.
