<p align="center">
  <a href="https://github.com/SurfacePHP/surface"><img src="docs/banner.svg" alt="SurfacePHP Clipboard" width="100%"></a>
</p>

<p align="center"><strong>Copy and paste plain text through the system clipboard.</strong></p>

<p align="center">
  <a href="https://packagist.org/packages/surfacephp/clipboard"><img alt="Packagist downloads" src="https://img.shields.io/packagist/dt/surfacephp/clipboard?style=flat-square&amp;logo=packagist"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="src/Clipboard.php">PHP API</a> ·
  <a href="https://github.com/SurfacePHP/surface/blob/main/docs/plugins.md">Plugin guide</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

## Installation

```sh
composer require surfacephp/clipboard
```

Rebuild your app. [Platform support](https://github.com/SurfacePHP/surface/blob/main/docs/plugin-platforms.md)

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

## Sponsors

**Sponsored by [Layeron](https://layeron.dev) and [Farlook](https://farlook.dev).** · [Open Collective](https://opencollective.com/surfacephp) · [Become a sponsor](https://github.com/SurfacePHP/surface#sponsors)
