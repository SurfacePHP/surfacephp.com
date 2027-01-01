# Battery

**Requires:** Native backend; hardware may be absent.

Rebuild the application or custom Dev Client. Stock Go lacks this package.

```php
use Surface\Battery\Battery;
use Surface\NativePluginException;

$unavailable = static fn (NativePluginException $e) => print($e->reason);
try {
    Battery::status()->then(static function (array $value): void {
        echo $value['percent'], '%';
        if ($value['charging'] === true) {
            echo ' (charging)';
        }
    }, $unavailable);
} catch (NativePluginException $e) {
    $unavailable($e);
}
```

`percent` is an integer from 0 through 100. `charging` is a boolean or
`null` when unknown. A missing battery or unavailable level produces an
error. A later call reads fresh data. No background service or permissions.

Linux uses the first readable system battery in sorted sysfs order; macOS
uses the first internal battery reported by IOKit. Windows and Android use
the system reading. iOS temporarily enables UIDevice battery monitoring
and restores the previous setting. Simulators may have no battery.

From the SDK checkout run `php packages/battery/tests/api.php`. To test
the real desktop ABI, pass the compiled library as the first argument
with PHP FFI enabled. The CI workflow also compiles the mobile sources.
