<p align="center"><img src="docs/banner.svg" alt="SurfacePHP AdMob" width="100%"></p>
<p align="center"><strong>Show Google AdMob banner, interstitial and rewarded ads on Android and iOS.</strong></p>
<p align="center"><a href="src/AdMob.php">PHP API</a></p>

## Installation

From your app directory, install [surfacephp/admob](https://packagist.org/packages/surfacephp/admob):

```sh
composer require surfacephp/admob
```

Use SurfacePHP 0.5.0 or newer. Build your own app to include the Google Mobile Ads SDK. AdMob is not bundled with Surface Go.

The examples below use Google's test app IDs. An **app ID** contains `~` and is set before building. An **ad unit ID** contains `/` and is passed to a PHP method. Omit the unit ID to request a test ad.

## Android

On Linux x64, install Android SDK 36, JDK 17 or 21 and Gradle 8.14.5. Put Gradle on your `PATH` or set `GRADLE` to its executable. The builder resolves Google Mobile Ads from Maven.

```sh
export SURFACE_ANDROID_APP_ID=dev.example.ads
export SURFACE_ANDROID_LABEL=Ads
export SURFACE_ADMOB_APP_ID=ca-app-pub-3940256099942544~3347511713
surface check . --platform android
surface build . ../ads.apk --platform android
```

## iOS

On an Apple silicon Mac with Xcode, PHP 8.4+, Composer and Rust, build for the iOS Simulator. The builder downloads and verifies Google Mobile Ads and User Messaging Platform.

```sh
rustup target add aarch64-apple-ios-sim
export SURFACE_APPLE_APP_ID=dev.example.ads
export SURFACE_ADMOB_APP_ID=ca-app-pub-3940256099942544~1458002511
surface check . --platform ios
surface build . --platform ios
```

## Banner

Resolve any required consent choices before initialization. The plugin does not present a consent form. With Composer's autoloader and the SurfacePHP event loop active:

```php
use Surface\AdMob\AdMob;

$error = static fn (Throwable $e) => error_log($e->getMessage());
AdMob::initialize()->then(static function () use ($error) {
    AdMob::banner()->then(static fn () => error_log('Banner loaded'), $error);
}, $error);
```

Reserve 50 points or dp at the bottom for the 320×50 banner. Call `AdMob::hideBanner()` to remove it.

## Interstitial and rewarded ads

After initialization, call `AdMob::interstitial()` at a natural break. For a rewarded ad, let the user opt in with a button. Both requests resolve when the ad closes. Grant the reward only if `earned` is true.

```php
AdMob::rewarded()->then(static function (array $result) {
    if ($result['earned']) {
        // Credit $result['amount'] of $result['type'] here.
    }
}, $error);
```

For production, replace the test app ID and pass the corresponding platform's ad unit ID to `banner()`, `interstitial()` or `rewarded()`.
