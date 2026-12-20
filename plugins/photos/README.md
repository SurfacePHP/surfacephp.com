<p align="center">
  <a href="https://github.com/SurfacePHP/surface"><img src="docs/banner.svg" alt="SurfacePHP Photos" width="100%"></a>
</p>

<p align="center"><strong>Choose images from the system picker or browse the photo library.</strong></p>

<p align="center">
  <a href="https://packagist.org/packages/surfacephp/photos"><img alt="Packagist downloads" src="https://img.shields.io/packagist/dt/surfacephp/photos?style=flat-square&amp;logo=packagist"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="src/Photos.php">PHP API</a> ·
  <a href="https://github.com/SurfacePHP/surface/blob/main/docs/plugins.md">Plugin guide</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

## Installation

```sh
composer require surfacephp/photos
```

Rebuild with a SurfacePHP SDK that supports `photos`, `files`.

## Usage

Pick one image and limit its longest side to 1280 pixels:

```php
use Surface\Photos\Photos;

Photos::pick(static function ($images, ?string $error): void {
    echo $error ?? ($images[0]['name'] ?? 'Cancelled');
}, limit: 1, maxDimension: 1280);
```

<details>
<summary>API notes and limitations</summary>

`pick()` opens the system image chooser. It returns a list of images with
`name`, `mime`, `width`, `height`, `size`, `status` and `base64`; cancellation
returns an empty list. On Android this does not require broad media access.
`pickerAvailable()` refers only to the embedded `PhotosPicker` view (iOS 17+).
Check `access()` and `requestAccess()` before listing assets with `recent()`.

Asynchronous calls return a request ID. The callback receives the result and a nullable error string.

</details>

## Sponsors

**Sponsored by [Layeron](https://layeron.dev) and [Farlook](https://farlook.dev).** · [Open Collective](https://opencollective.com/surfacephp) · [Become a sponsor](https://github.com/SurfacePHP/surface#sponsors)
