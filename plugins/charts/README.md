# Charts

Rebuild with a SurfacePHP SDK that supports `charts`.

## Usage

Add a bar chart to your component tree. Each row supplies a label and a number.

```php
use Surface\Charts\Charts;

$sales = Charts::bar('sales', [
    ['month' => 'Jan', 'total' => 12],
    ['month' => 'Feb', 'total' => 21],
    ['month' => 'Mar', 'total' => 16],
], 'month', 'total');
```

<details>
<summary>API notes and limitations</summary>

Rows are JSON objects. Use numeric measures. Charts::plot accepts custom NSH plot children for more complex charts.

</details>

## Platforms and migration

On Linux, Android, Windows, macOS and iOS use a native host built with
`charts`. No network or data-provider permission is needed. For 1.0.0,
keep `bar()` and `line()` calls and pass `plot()` a list of mark components.
An associative outer array or a list used as a row throws
`InvalidArgumentException`. Supply a nonzero height and matching column keys.
The SDK's `tests/android-features.php` checks the rendered heights for
values 2, 8 and 4 and the line plot below them.
