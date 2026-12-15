# Layout & styling

`Column` arranges children vertically. `Row` arranges them horizontally.
Both take a unique ID and an ordered list of nodes. Use `spacing` for the
gap between siblings and `padding` for the space inside a container.

## Compose a profile card

Replace `hello/app.php` in the [starter project](/wiki/Getting-Started).

```php [app.php]
<?php
require getenv('SURFACE_AUTOLOAD');

use Surface\{App, Column, Row, Text};

App::run(new Column('profile', [
    new Text('name', 'Ada', fontSize: 28),
    new Text('role', 'Developer'),
    new Row('stats', [
        new Text('projects', '4 projects'),
        new Text('reviews', '12 reviews'),
    ], spacing: 16, padding: 12, class: 'rounded-lg bg-neutral-200'),
], spacing: 8, padding: 24), title: 'Profile', width: 420, height: 260);
```

The two counts share a row. Increase only the row's `padding` to 24:
the contents move away from the edge, but the gap between the counts stays 16.
This screen has no mutable state, so the root can be a node instead of a closure.

## Choose a styling mechanism

| Need | Use |
| --- | --- |
| Consistent gaps | `spacing: 12` on a `Row` or `Column` |
| Space around the whole page | `padding: 24` on the root |
| Larger text | `fontSize: 24` on `Text` |
| Borders, colors, alignment | `class:` with supported NSH Tailwind utilities |
| Switch from one to two columns | [Screen measurements](/guide/screens) |

Spacing and padding must be finite and non-negative. `fontSize` must be positive.
Native classes are interpreted by NSH, not by a browser. CSS selectors, a
JavaScript Tailwind configuration or a linked stylesheet do not style native nodes.

## When a control has no PHP wrapper

Use `Surface\Nsh` with the exact [component name](/reference/components).
Pass component properties in `attributes`, event closures in `handlers`,
and layout classes through `class`. For example, inside a column:

```php
new \Surface\Nsh('badge', 'View',
    children: [new \Surface\Text('badge-text', 'Ready')],
    class: 'rounded-md px-3 py-2',
)
```

Give scrollable content a bounded height. If a row overflows a narrow screen,
change the layout or allow the content to wrap before reducing text size.
