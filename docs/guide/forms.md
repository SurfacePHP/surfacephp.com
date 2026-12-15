# Forms & validation

Keep the draft separate from the saved value. A text field emits a string,
and a checkbox emits a boolean. Give each its own signal, then derive the
button state rather than storing a third flag that can become stale.

```php [app.php]
<?php
require getenv('SURFACE_AUTOLOAD');

use Surface\{App, Button, Checkbox, Column, Input, Signal, Text};

$name = new Signal('');
$accepted = new Signal(false);
$saved = new Signal('');

App::run(function () use ($name, $accepted, $saved) {
    $value = trim($name->get());
    $valid = $value !== '' && $accepted->get();
    return new Column('form', [
        new Text('label', 'Display name'),
        new Input('name', $name->get(), $name->set(...), placeholder: 'Ada'),
        new Checkbox('confirm', 'Use this name', $accepted->get(), $accepted->set(...)),
        new Button('save', 'Apply', fn () => $saved->set($value), disabled: !$valid),
        new Text('summary', $saved->get() === '' ? 'Not set' : 'Current: ' . $saved->get()),
    ], spacing: 12, padding: 24);
}, title: 'Profile', avoidKeyboard: true);
```

## Check the behavior

1. Enter only spaces and tick the checkbox. **Apply** stays disabled.
2. Enter `Ada` and apply. The summary becomes **Current: Ada**.
3. Change the draft to `Lin`. The summary stays **Current: Ada** until you apply it.

`avoidKeyboard` reserves space for the on-screen keyboard. On a small screen
use a bounded [Scroll](/reference/layout#scroll) container for a long form.

## Handle sensitive input

`new Input('pin', $pin->get(), $pin->set(...), masked: true)` hides the
displayed characters. It does not encrypt or persist the value. Use
`new Signal('', key: false)` to keep this draft out of reload state.
For secrets at rest, check [Secure Storage](/plugins/secure-storage) support
on your target before choosing a storage strategy.
