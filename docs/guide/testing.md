# Test a native app

Start with the [counter with Reset](/wiki/Getting-Started). There are three
different questions to answer: can the host render the app, do handlers
change the right state, and can a person actually use the controls?

## Check startup without a display

```sh
surface check hello
```

The Linux CLI prints one JSON object per snapshot. Each has `window` metadata
and a `root` with IDs, properties and children. With the counter you should see
three snapshots. A static screen without a button can produce just one.
Use the exit status in CI; avoid comparing an entire serialized tree when
you only care about one label.

## Exercise Reset explicitly

Save this file next to the counter's `app.php`. It uses a regular PHP CLI
compatible with the SDK and its dependencies. The initial snapshot registers
the mounted nodes before the first event.

```php [test.php]
<?php
use Surface\App;

require __DIR__ . '/app.php';

function expectCount(string $snapshot, int $expected): void
{
    $tree = json_decode($snapshot, true, flags: JSON_THROW_ON_ERROR);
    $label = $tree['root']['children'][0]['props']['text'] ?? null;
    if ($label !== "Count: $expected") {
        throw new RuntimeException("Expected $expected, got $label");
    }
}

expectCount(App::snapshot(), 0);
expectCount(App::dispatch('increment', 'click'), 1);
expectCount(App::dispatch('reset', 'click'), 0);
expectCount(App::dispatch('reset', 'click'), 0);
echo "Counter passed\n";
```

For the default shell installation on Linux:

```sh
SURFACE_AUTOLOAD="$HOME/.surfacephp/sdk/sdk/autoload.php" php hello/test.php
```

Adjust the SDK directory for a manual installation. The first argument of
`dispatch` is the node ID. A PHP `Button` expects `click` with no payload;
raw NSH components use their own [events](/reference/components).
The last call verifies that a disabled Reset leaves the count at zero.

## Check the real window

Run `surface run hello --no-reload`. Resize the window, activate the buttons
with the input devices you support, and restart. For a [form](/guide/forms),
check focus and keyboard overlap. For [storage](/guide/storage), test a
missing file and a restart after saving. Use a temporary `SURFACE_DATA_DIR`
so tests do not change real preferences.

Web projects use an HTTP check instead. On Android use a device or emulator:
the Linux CLI does not implement `surface check --platform android`.
