# Local storage

Use `Surface\Storage` for data that should survive a full restart. It reads
and writes paths relative to a private application directory. Use the same
application ID across releases to keep access to existing files.

## Remember a setting

```php [app.php]
<?php
require getenv('SURFACE_AUTOLOAD');

use Surface\{App, Button, Checkbox, Column, Signal, Storage, Text};

$files = new Storage('dev.example.reader');
$enabled = new Signal(false, key: false);
$status = new Signal('', key: false);
try {
    if ($files->exists('prefs.json')) {
        $prefs = $files->readJson('prefs.json');
        $enabled->set(($prefs['largeText'] ?? false) === true);
    }
} catch (RuntimeException | JsonException $error) {
    $status->set('Could not read preferences. Using defaults.');
}

$save = function () use ($files, $enabled, $status) {
    try {
        $files->writeJson('prefs.json', ['largeText' => $enabled->get()]);
        $status->set('Saved');
    } catch (RuntimeException | JsonException $error) {
        $status->set('Could not save preferences.');
    }
};

App::run(fn () => new Column('prefs', [
    new Text('sample', 'Preview', fontSize: $enabled->get() ? 28 : 16),
    new Checkbox('large', 'Large text', $enabled->get(), $enabled->set(...)),
    new Button('save', 'Save', $save),
    new Text('status', $status->get()),
], spacing: 12, padding: 20), title: 'Preferences');
```

Turn on **Large text**, save and restart. The preview should still use 28.
`key: false` keeps developer reload state out of this test. Reading at startup
and writing in the button callback avoids disk I/O on every render.

## Find the files

`$files->directory()` returns the actual location. An absolute
`SURFACE_DATA_DIR` supplied by the host overrides the normal per-app path.
Otherwise the SDK appends the app ID to the following base:

| Host | Default base |
| --- | --- |
| Linux | `$XDG_DATA_HOME` or `~/.local/share` |
| macOS | `~/Library/Application Support` |
| Windows | `%APPDATA%` |

Use relative paths like `notes/first.txt`. The SDK rejects `..`, empty
segments and symbolic links. `write()` writes bytes to a temporary file
and renames it into place. Atomic replacement does not merge concurrent edits.
For a user-selected document use [Files](/plugins/files); for credentials
check the [Secure Storage](/plugins/secure-storage) plugin.
