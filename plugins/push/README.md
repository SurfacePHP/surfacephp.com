<p align="center">
  <a href="https://github.com/SurfacePHP/surface"><img src="docs/banner.svg" alt="SurfacePHP Push Notifications" width="100%"></a>
</p>

<p align="center"><strong>Check for a push provider and handle remote notification events.</strong></p>

<p align="center">
  <a href="https://packagist.org/packages/surfacephp/push"><img alt="Packagist downloads" src="https://img.shields.io/packagist/dt/surfacephp/push?style=flat-square&amp;logo=packagist"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="src/Push.php">PHP API</a> ·
  <a href="https://github.com/SurfacePHP/surface/blob/main/docs/plugins.md">Plugin guide</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

## Installation

```sh
composer require surfacephp/push
```

Rebuild with a SurfacePHP SDK that supports `push`.

## Usage

Check availability before registration. Delivery requires a configured native provider.

```php
use Surface\Push\Push;

Push::available(static function ($available, ?string $error): void {
    echo $error ?? ($available ? 'Available' : 'Unavailable');
});
```

<details>
<summary>API notes and limitations</summary>

The preview SDK does not include an FCM or APNs provider.

Delivery requires a configured platform push provider and signing entitlements. Call nextEvent again after each delivery; complete background deliveries by ID.

Asynchronous calls return a request ID. The callback receives the result and a nullable error string.

</details>

## Sponsors

**Sponsored by [Layeron](https://layeron.dev) and [Farlook](https://farlook.dev).** · [Open Collective](https://opencollective.com/surfacephp) · [Become a sponsor](https://github.com/SurfacePHP/surface#sponsors)
