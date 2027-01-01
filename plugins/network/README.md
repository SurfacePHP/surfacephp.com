# Network

Rebuild your app. [Platform support](/plugin-platforms)

## Usage

On Android, check whether the system has validated internet access:

```php
use Surface\Network\Network;

Network::status()->then(function (array $status): void {
    echo $status['validated'] ? 'Internet available' : 'Not verified';
});
```

<details>
<summary>API notes and limitations</summary>

Returns a `Surface\NativeRequest` resolving to `connected` (active network capabilities available), `internet` (network advertises Internet capability), `validated` (Android validated Internet connectivity), `metered` (boolean or `null` when no active network), and `transports` (array of known transport names). This is a snapshot, not a guarantee that an endpoint is reachable. Requires the normal `android.permission.ACCESS_NETWORK_STATE` permission declared by the plugin.

</details>

## Platforms and migration

Keep the `status()` call when upgrading to 1.0.0. Treat unknown values
as unknown: iOS and macOS report path connectivity and an `expensive` flag,
with `internet`, `validated` and `metered` set to `null`. Earlier macOS
builds inferred internet access from a default route. Use `connected`
to test the route and handle endpoint failures separately. Each Apple
monitor stops at the first update, on shutdown or after five seconds.
Windows uses the
connection profile. Linux needs NetworkManager and `nmcli`; the request
rejects when the service is unavailable. Always handle the actual network
operation's errors separately. The SDK's `tests/android-actions.php` verifies
an offline snapshot before and after backgrounding.
