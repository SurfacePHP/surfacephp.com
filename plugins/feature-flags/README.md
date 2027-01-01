# Feature Flags

**Requires:** PHP.

Save as `example.php` in the project and run `php example.php`:

```php
<?php

use Surface\FeatureFlags\FeatureFlags;

require __DIR__ . '/vendor/autoload.php';

$flags = new FeatureFlags(['newMenu' => 0], ['tester' => ['newMenu' => true]]);
$result = $flags->snapshot('tester');
var_dump($result);
```

Use stable subject identifiers and integer percentages from 0 to 100. Explicit overrides win. Unknown flags are off. This is for presentation and experiments only; enforce access controls on the server.

Run `php vendor/surfacephp/feature-flags/tests/api.php` to check the example and error cases.
