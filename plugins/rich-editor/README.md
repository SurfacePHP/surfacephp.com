<p align="center">
  <a href="https://github.com/SurfacePHP/surface"><img src="docs/banner.svg" alt="SurfacePHP Rich Text Editor" width="100%"></a>
</p>

<p align="center"><strong>Edit a structured document in a native rich text view.</strong></p>

<p align="center">
  <a href="https://packagist.org/packages/surfacephp/rich-editor"><img alt="Packagist downloads" src="https://img.shields.io/packagist/dt/surfacephp/rich-editor?style=flat-square&amp;logo=packagist"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="src/RichEditor.php">PHP API</a> ·
  <a href="https://github.com/SurfacePHP/surface/blob/main/docs/plugins.md">Plugin guide</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

## Installation

```sh
composer require surfacephp/rich-editor
```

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

## Sponsors

**Sponsored by [Layeron](https://layeron.dev) and [Farlook](https://farlook.dev).** · [Open Collective](https://opencollective.com/surfacephp) · [Become a sponsor](https://github.com/SurfacePHP/surface#sponsors)
