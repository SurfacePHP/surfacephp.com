# Math

Rebuild with a SurfacePHP SDK that supports `math`.

## Usage

Pass TeX without surrounding dollar signs:

```php
use Surface\Math\Math;

$equation = Math::formula('distance', 'd = \\sqrt{x^2 + y^2}');
```

<details>
<summary>API notes and limitations</summary>

Pass a TeX expression without delimiters. Math::markdown accepts mixed Markdown and formulas.

</details>

## Platforms and migration

Use a native host with `math` on Linux, Android, Windows, macOS or iOS.
Both methods keep their signatures in 1.0.0. Use single-quoted PHP
strings to preserve TeX backslashes and give equations room for fractions
and superscripts. The renderer supports a subset of TeX; check unfamiliar
commands before relying on their output. If the feature is absent, rebuild
the client. The SDK's `tests/runtime/android-features/app.php` displays a
fraction and a separate Markdown caption on the Plots page.
