# Rich Text Editor

Rebuild with a SurfacePHP SDK that supports `rich-editor`.

## Usage

Mount the editor and inspect changes as the user types:

```php
use Surface\RichEditor\RichEditor;

$editor = RichEditor::view('article', onChange: static function ($change): void {
    print_r($change);
});
```

<details>
<summary>API notes and limitations</summary>

Use a document array for initial content. Read the current document with RichEditor::document after mounting.

</details>

## Platforms and migration

Linux, Android, Windows, macOS and iOS use the native `rich-editor` feature.
Keep the view ID stable across updates in 1.0.0. Treat `onChange` as
a revision notification. Call `document()` for the current structured
content. Wait for `insertText()` to complete before reading the document;
both callbacks take a result and an error. Handle an unavailable ref when
the view is unmounted. The SDK's `tests/runtime/android-features/app.php`
inserts text, accepts keyboard input and checks the resulting paragraph.
