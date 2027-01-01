# Your first app

Build a desktop counter, change its behavior, and verify it without opening
a window. These commands use the [installed CLI](/guide/install).
You can also [run the counter in Surface Studio](./Surface-Studio.md#run-your-first-project).

## Create a native project

<span id="install-the-cli"></span>

Start with the [1.0.0 SDK and Studio](/guide/install). Check `surface --version`, then run:

```sh
surface init hello --native
surface run hello
```

The starter window shows **Hello, SurfacePHP!**, **Count: 0** and an
**Increment** button. Click twice. The label should read **Count: 2**.
Keep the terminal open while you edit `hello/app.php`.

## Add a reset button

Replace the contents of `hello/app.php` with this complete file:

```php [app.php]
<?php
require getenv('SURFACE_AUTOLOAD');

use Surface\{App, Button, Column, Row, Signal, Text};

$count = new Signal(0, key: 'counter');

App::run(fn () => new Column('home', [
    new Text('value', "Count: {$count->value}", fontSize: 28),
    new Row('actions', [
        new Button('increment', 'Increment', fn () => $count->value++),
        new Button('reset', 'Reset', fn () => $count->set(0),
            disabled: $count->get() === 0),
    ], spacing: 12),
], spacing: 16, padding: 24), title: 'Counter', width: 420, height: 240);
```

Save, click **Increment**, then **Reset**. At zero the reset button becomes
disabled. If the app does not reload, stop the command and run `surface run hello`
again. On Linux, set `SURFACE_WATCH_POLL=1` to force periodic file scans.

## What changed?

- `Signal` holds the mutable value **outside** the function that builds the UI.
- `App::run()` receives a closure so it can read the latest value for every render.
- `Column` stacks the label and actions. `Row` puts the buttons side by side.
- `increment` and `reset` are distinct node IDs. The event dispatcher uses
  these, not the visible labels, to find the correct PHP closure.

## Verify the result

Close the window and run:

```sh
surface check hello
```

The Linux SDK prints JSON snapshots. Look for `Count: 0`, `Count: 1` and
`Count: 2`. The check exercises the first button; it does not verify Reset.
For that, see [testing specific interactions](/guide/testing).

## Where next?

Keep the `hello` project. The other native tutorials provide replacement
`app.php` files, so save your changes before starting another example.
Learn the [project layout](/guide/project) or [preview on Android](./Surface-Go.md).
If you already have a PHP website, start with [Web Mode](/guide/web).
