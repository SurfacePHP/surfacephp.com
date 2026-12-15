# Lists & identity

List positions change when a user filters, sorts or deletes a row. Use the
record's stable key in each node ID so the action still targets the same
item after the tree changes.

## Remove an item

```php [app.php]
<?php
require getenv('SURFACE_AUTOLOAD');

use Surface\{App, Button, Column, Row, Signal, Text};

$items = new Signal(['a' => 'Draft', 'b' => 'Review', 'c' => 'Publish']);

App::run(function () use ($items) {
    $rows = [];
    foreach ($items->get() as $key => $title) {
        $remove = function () use ($items, $key) {
            $next = $items->get();
            unset($next[$key]);
            $items->set($next);
        };
        $rows[] = new Row("row-$key", [
            new Text("title-$key", $title),
            new Button("remove-$key", 'Remove', $remove),
        ], spacing: 16);
    }
    return new Column('tasks', [
        new Text('summary', count($rows) . ' remaining'),
        ...$rows,
    ], spacing: 10, padding: 20);
}, title: 'Tasks');
```

Remove Draft. Review moves up but its button is still `remove-b`. Each
closure captures the key by value and reads the **current** collection when
clicked. Capturing the entire initial array could bring back a deleted item.

## Longer collections

For a large list, give the native [List](/reference/layout#list) a bounded
viewport and an estimated row size. This replaces the outer `Column` above:

```php
return new \Surface\Nsh('tasks', 'List',
    attributes: ['estimatedItemSize' => 44],
    children: $rows,
    class: 'h-64',
);
```

Virtualization reduces native rendering work. PHP still constructs the
`$rows` array in this example. For a large database, request a page at a time
and keep record IDs stable between pages. Store the underlying data rather
than the rendered nodes when [saving to disk](/guide/storage).
