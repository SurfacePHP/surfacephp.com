<p align="center">
  <a href="https://github.com/SurfacePHP/surface"><img src="docs/banner.svg" alt="SurfacePHP Syntax Highlighting" width="100%"></a>
</p>

<p align="center"><strong>Display highlighted source code without executing it.</strong></p>

<p align="center">
  <a href="https://packagist.org/packages/surfacephp/syntax-highlight"><img alt="Packagist downloads" src="https://img.shields.io/packagist/dt/surfacephp/syntax-highlight?style=flat-square&amp;logo=packagist"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="src/SyntaxHighlight.php">PHP API</a> ·
  <a href="https://github.com/SurfacePHP/surface/blob/main/docs/plugins.md">Plugin guide</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

## Installation

```sh
composer require surfacephp/syntax-highlight
```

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

## Sponsors

**Sponsored by [Layeron](https://layeron.dev) and [Farlook](https://farlook.dev).** · [Open Collective](https://opencollective.com/surfacephp) · [Become a sponsor](https://github.com/SurfacePHP/surface#sponsors)
