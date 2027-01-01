# Tree View

**Requires:** PHP.

Save as `example.php` in the project and run `php example.php`:

```php
<?php

use Surface\TreeView\TreeView;

require __DIR__ . '/vendor/autoload.php';

$tree = new TreeView([['id' => 'root'], ['id' => 'note', 'parent' => 'root']]);
$result = $tree->visible(['root']);
var_dump($result);
```

Supply records with unique nonempty string ids and optional parent ids. Roots use null or omit parent. Visible rows come in depth-first order with depth and branch metadata. Expansion is controlled by the caller. Orphans and cycles fail at construction.

Run `php vendor/surfacephp/tree-view/tests/api.php` to check the example and error cases.
