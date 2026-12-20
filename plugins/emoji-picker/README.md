<p align="center">
  <a href="https://github.com/SurfacePHP/surface"><img src="docs/banner.svg" alt="SurfacePHP Emoji Picker" width="100%"></a>
</p>

<p align="center"><strong>Let users search for an emoji and select it in a native picker.</strong></p>

<p align="center">
  <a href="https://packagist.org/packages/surfacephp/emoji-picker"><img alt="Packagist downloads" src="https://img.shields.io/packagist/dt/surfacephp/emoji-picker?style=flat-square&amp;logo=packagist"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="src/EmojiPicker.php">PHP API</a> ·
  <a href="https://github.com/SurfacePHP/surface/blob/main/docs/plugins.md">Plugin guide</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

## Installation

```sh
composer require surfacephp/emoji-picker
```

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

## Sponsors

**Sponsored by [Layeron](https://layeron.dev) and [Farlook](https://farlook.dev).** · [Open Collective](https://opencollective.com/surfacephp) · [Become a sponsor](https://github.com/SurfacePHP/surface#sponsors)
