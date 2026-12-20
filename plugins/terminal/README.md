<p align="center">
  <a href="https://github.com/SurfacePHP/surface"><img src="docs/banner.svg" alt="SurfacePHP Terminal" width="100%"></a>
</p>

<p align="center"><strong>Display terminal output and handle keyboard input in a native view.</strong></p>

<p align="center">
  <a href="https://packagist.org/packages/surfacephp/terminal"><img alt="Packagist downloads" src="https://img.shields.io/packagist/dt/surfacephp/terminal?style=flat-square&amp;logo=packagist"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="src/Terminal.php">PHP API</a> ·
  <a href="https://github.com/SurfacePHP/surface/blob/main/docs/plugins.md">Plugin guide</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

## Installation

```sh
composer require surfacephp/terminal
```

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

## Sponsors

**Sponsored by [Layeron](https://layeron.dev) and [Farlook](https://farlook.dev).** · [Open Collective](https://opencollective.com/surfacephp) · [Become a sponsor](https://github.com/SurfacePHP/surface#sponsors)
