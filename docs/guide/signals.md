# Signals & events

A `Signal` is a mutable PHP object shared between your render function and
event handlers. Each time the host asks for the UI, the render function reads
the current values and builds the next tree.

## Connect three controls

Move the slider. Both the label and progress bar follow it. Press **Mute** to
change the same value from a different callback.

```php [app.php]
<?php
require getenv('SURFACE_AUTOLOAD');

use Surface\{App, Button, Column, Progress, Signal, Slider, Text};

$volume = new Signal(35, key: 'volume');

App::run(fn () => new Column('mixer', [
    new Text('level', 'Volume: ' . round($volume->get()) . '%'),
    new Slider('gain', $volume->get(), $volume->set(...), step: 5),
    new Progress('meter', $volume->get()),
    new Button('mute', 'Mute', fn () => $volume->set(0)),
], spacing: 14, padding: 24), title: 'Volume');
```

`$volume->set(...)` is PHP's first-class callable syntax. It passes a
closure to the slider. `$volume->set(0)` would run immediately, while the
tree is being built. Wrap an explicit argument in `fn () => …` instead.

## Choose the right callback

| Control | Callback receives | Example |
| --- | --- | --- |
| Button | no arguments | `fn () => $count->value++` |
| Input | `string` | `$draft->set(...)` |
| Checkbox | `bool` | `$enabled->set(...)` |
| Slider | `int` or `float` | `fn ($n) => $volume->set(round($n))` |

The default slider and progress range is 0-100. When changing the range,
set `min` and `max` on **both** nodes and choose a valid initial value.

## State across edits

Native desktop live reload can restore compatible scalar and array state.
Use unique string keys for signals whose identity should survive refactoring.
Use `key: false` for a transient value such as a password field. Changing an
initial value from an integer to a string prevents restoration of the old type.

Create the signal once outside `App::run()`. A new signal inside the render
closure resets the state or collides with an existing reload key. A signal
does not replace [storage](/guide/storage) when the user quits the app.
