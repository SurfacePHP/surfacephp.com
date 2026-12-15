# Navigation

Use `Navigator` to hold a stack of route names. Decide which nodes to render
in the root closure. It is the PHP code, not a URL router, that maps a route
to a screen.

## Open a settings screen

```php [app.php]
<?php
require getenv('SURFACE_AUTOLOAD');

use Surface\{App, Button, Column, Navigator, Signal, Slider, Text};

$nav = new Navigator('/');
$size = new Signal(18);

App::run(fn () => $nav->current() === '/settings'
    ? new Column('settings', [
        new Text('size', 'Text size: ' . $size->get()),
        new Slider('font', $size->get(), $size->set(...), min: 12, max: 36),
        new Button('back', 'Back', $nav->pop(...)),
    ], spacing: 12, padding: 20)
    : new Column('home', [
        new Text('preview', 'Read me', fontSize: $size->get()),
        new Button('open', 'Settings', fn () => $nav->push('/settings')),
    ], spacing: 12, padding: 20),
    title: 'Reader');
```

Open Settings, increase the size and go back. The preview grows because
`$size` belongs to the app, not to the settings page. The route and setting
have independent lifetimes.

## Stack operations

| Operation | Before | After |
| --- | --- | --- |
| `push('/edit')` | `/` | `/` → `/edit` |
| `replace('/done')` | `/` → `/edit` | `/` → `/done` |
| `pop()` | `/` → `/done` | `/` |
| `pop()` at root | `/` | `/` |

`current()` returns the top route. `canPop()` tells you whether a previous
route exists. Names must be nonempty with no surrounding whitespace.
Use `replace()` after completing a flow that should not be reopened by Back.
To put an existing web page on a route, see [Hybrid apps](/wiki/Hybrid).
