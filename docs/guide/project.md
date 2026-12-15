# Project structure

Run `surface init hello --native` in an empty parent directory. The Linux
0.4.0 SDK creates a project like this:

```text
hello/
├── app.php
├── composer.json
├── .gitignore
└── .surface/
    └── packages/
```

## Entry point and autoloading

`surface run hello` starts `app.php` with `SURFACE_AUTOLOAD` pointing to the
SDK autoloader. Opening `app.php` in a regular PHP web server does not create
a native host. Keep the generated bootstrap when you add dependencies:

```php
require getenv('SURFACE_AUTOLOAD');
if (is_file(__DIR__ . '/vendor/autoload.php')) {
    require __DIR__ . '/vendor/autoload.php';
}
```

The first file provides classes like `Surface\App`. The second loads **your**
dependencies. It exists after a local Composer install. Use `__DIR__` for
assets bundled with the app, and [Storage](/guide/storage) for files the user changes.

## Composer and the SDK

The generated `composer.json` advertises the embedded SDK through `provide`.
Its path repository points to `.surface/packages/*`. For this layout Composer
can resolve the local [plugin catalog](/catalog) without installing a second SDK.

Commit `app.php`, `composer.json`, the app's `composer.lock` and your source
files. On a fresh checkout, restore missing path repositories from the matching
SDK's `packages/` before `composer install`. Do not commit the whole SDK.

## Split a screen into files

Start with a plain PHP function. Pass the state it needs, rather than
constructing a fresh signal on each render.

```php [src/Status.php]
<?php
use Surface\Text;

function statusLabel(int $count): Text
{
    return new Text('status', "$count items");
}
```

Load it with `require_once __DIR__ . '/src/Status.php';` after the bootstrap.
Replace the label in the [counter](/wiki/Getting-Started) with
`statusLabel($count->get())`. If you render the function more than once in
the same tree, make the ID a parameter so each instance is unique.

## Other project types

| Mode | Entry point | What renders the screen |
| --- | --- | --- |
| Native | `app.php` | NSH |
| [Web](/guide/web) | Front controller selected by `surface.web.json` | System WebView |
| [Hybrid](/wiki/Hybrid) | `app.php` and `public/index.php` | Native shell with an embedded WebView |
