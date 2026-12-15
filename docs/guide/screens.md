# Responsive screens

Desktop windows can resize. A phone can rotate, show its keyboard or expose
a hinge. Read the space the host gives your app instead of choosing a layout
from the operating system name.

## Switch between a row and a column

```php [app.php]
<?php
require getenv('SURFACE_AUTOLOAD');

use Surface\{App, Column, Row, Text};

App::run(function () {
    $screen = App::screen();
    $width = $screen?->availableWidth() ?? 0;
    $panes = [
        new Text('inbox', 'Inbox', fontSize: 24),
        new Text('message', 'Select a message'),
    ];
    return $width >= 600
        ? new Row('wide', $panes, spacing: 32, padding: 24)
        : new Column('compact', $panes, spacing: 12, padding: 16);
}, title: 'Mail', avoidKeyboard: true);
```

`App::screen()` can return `null` on the first frame. The example initially
chooses the compact view. Reading the measurement subscribes the root to
changes; resize the window across 600 logical points to switch layouts.

## Choose a sizing strategy

- `breakpoint()` returns `compact`, `medium`, `expanded` or `large`,
  with boundaries at 600, 840 and 1200 logical points.
- `safeArea: true` is the mobile default. Do not add the system insets
  twice. Use `safeArea: false` only when your own layout handles the edges.
- `avoidKeyboard: true` reserves the larger of the keyboard and bottom inset.
  Test the last field in a long form on a small screen.
- With `autoScale: true`, the runtime scales the whole content tree. Do
  not also multiply those dimensions by `scaled()` in PHP.

For foldables, check the reported [folding features](/wiki/Native-API#foldable-displays);
a wide window alone cannot tell you whether a hinge obstructs a button.
