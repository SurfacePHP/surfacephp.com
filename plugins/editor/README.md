# Code Editor

Rebuild with a SurfacePHP SDK that supports `editor`.

## Usage

Show the difference between two PHP snippets:

```php
use Surface\Editor\Editor;

$diff = Editor::diff('revision', 'echo 40;', 'echo 42;');
```

<details>
<summary>API notes and limitations</summary>

Use the `text` argument for initial content and the change callback for edits.
`Editor::diff()` compares two strings.

</details>

## Platforms and migration

Linux, Android, Windows, macOS and iOS use the native `editor` feature.
Keep a stable view ID on upgrade to 1.0.0. After mounting, update the
buffer with `setValue()` and read it with `value()`. A ref callback accepts
the result and a nullable error; handle that error if a view was removed.
Save unsaved changes before leaving the screen. The SDK example
`tests/runtime/android-features/app.php` exercises both refs, keyboard input
and a side-by-side diff.
