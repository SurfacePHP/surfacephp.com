<p align="center">
  <a href="https://github.com/SurfacePHP/surface"><img src="docs/banner.svg" alt="SurfacePHP Speech Recognition" width="100%"></a>
</p>

<p align="center"><strong>Transcribe speech with the device’s recognition service.</strong></p>

<p align="center">
  <a href="https://packagist.org/packages/surfacephp/speech"><img alt="Packagist downloads" src="https://img.shields.io/packagist/dt/surfacephp/speech?style=flat-square&amp;logo=packagist"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="src/Speech.php">PHP API</a> ·
  <a href="https://github.com/SurfacePHP/surface/blob/main/docs/plugins.md">Plugin guide</a> ·
  <a href="LICENSE">MIT</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

## Installation

```sh
composer require surfacephp/speech
```

Rebuild with a SurfacePHP SDK that supports `speech`.

## Usage

After microphone access is granted, start a session and read its first event:

```php
use Surface\Speech\Speech;

Speech::recognize(static function ($session, ?string $error): void {
    if ($error === null) {
        Speech::next($session, static fn ($event) => print_r($event));
    }
}, language: 'en-US');
```

<details>
<summary>API notes and limitations</summary>

The callback receives a session ID. Read events with next until end. stop requests a final result; abort discards the session. Requires microphone access.

Asynchronous calls return a request ID. The callback receives the result and a nullable error string.

</details>

## Sponsors

**Sponsored by [Layeron](https://layeron.dev) and [Farlook](https://farlook.dev).** · [Open Collective](https://opencollective.com/surfacephp) · [Become a sponsor](https://github.com/SurfacePHP/surface#sponsors)
