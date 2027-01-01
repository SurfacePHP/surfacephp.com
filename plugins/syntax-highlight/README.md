# Syntax Highlighting

Rebuild with a SurfacePHP SDK that supports `highlight`.

## Usage

Add a read-only PHP snippet to your component tree:

```php
use Surface\SyntaxHighlight\SyntaxHighlight;

$snippet = SyntaxHighlight::code('example', 'echo 42;', 'php');
```

<details>
<summary>API notes and limitations</summary>

The code is displayed as text, never executed. Unknown languages fall back to plain text.

</details>

## Platforms and migration

On Linux, Android, Windows, macOS and iOS the native feature is `highlight`.
Keep the same `code()` call for 1.0.0. Supply the language explicitly.
If a client lacks the feature, rebuild it before using the component.
Use a new ID for a second snippet in the same tree. The SDK's
`tests/android-features.php` verifies distinct token colors in a PHP
fragment rendered offline.
