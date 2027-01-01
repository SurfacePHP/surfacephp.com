# Unit Converter

**Requires:** PHP.

Save as `example.php` in the project and run `php example.php`:

```php
<?php

use Surface\UnitConverter\UnitConverter;

require __DIR__ . '/vendor/autoload.php';

$result = UnitConverter::convert(32, 'F', 'C');
var_dump($result);
```

Pass case-sensitive symbols. Call compatible to list possible targets. Base units are m, kg, l, C and m/s. Conversion uses floating point, with US liquid gallons denoted gal-US.

Run `php vendor/surfacephp/unit-converter/tests/api.php` to check the example and error cases.
