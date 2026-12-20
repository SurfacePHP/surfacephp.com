<p align="center">
  <a href="https://github.com/SurfacePHP/surface"><img src="docs/banner.svg" alt="SurfacePHP Math" width="100%"></a>
</p>

<p align="center"><strong>Render TeX equations on their own or inside Markdown.</strong></p>

<p align="center">
  <a href="https://packagist.org/packages/surfacephp/math"><img alt="Packagist downloads" src="https://img.shields.io/packagist/dt/surfacephp/math?style=flat-square&amp;logo=packagist"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="src/Math.php">PHP API</a> ·
  <a href="https://github.com/SurfacePHP/surface/blob/main/docs/plugins.md">Plugin guide</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

## Installation

```sh
composer require surfacephp/math
```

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

## Sponsors

**Sponsored by [Layeron](https://layeron.dev) and [Farlook](https://farlook.dev).** · [Open Collective](https://opencollective.com/surfacephp) · [Become a sponsor](https://github.com/SurfacePHP/surface#sponsors)
