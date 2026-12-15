# Wrap a PHP website

Choose Web Mode when the interface already exists as HTML, CSS and JavaScript.
SurfacePHP launches a local PHP server and shows it in a system WebView.
Your routes still receive ordinary HTTP requests.

## Try a plain PHP site

Create `site/public/index.php`:

```php [public/index.php]
<?php
$name = htmlspecialchars($_GET['name'] ?? 'Surface', ENT_QUOTES, 'UTF-8');
?>
<h1>Hello, <?= $name ?></h1>
<form method="get">
  <label>Name <input name="name"></label>
  <button>Greet</button>
</form>
```

From the directory **containing** `site`, run:

```sh
surface wrap site --prepare
surface run site
```

Enter `Ada`. The window should show **Hello, Ada**. `--prepare` writes the
configuration without opening a window. It prefers `public/index.php` and
falls back to `index.php` in the project root.

## Inspect the configuration

```json [surface.web.json]
{
  "mode": "web",
  "public": "public",
  "entry": "index.php",
  "title": "site",
  "framework": "php"
}
```

`public` is relative to the project. `entry` is relative to `public`. If you
move the front controller, check these fields before wrapping again.

## Laravel and Symfony

Start in the application's root. Install the locked PHP dependencies. For a
project with an npm lockfile and a `build` script, also build the frontend:

```sh
composer install
npm ci
npm run build
surface wrap . --prepare
surface run .
```

- **Laravel:** the wrapper recognizes `laravel/framework` or `artisan`.
  Check that Blade loads the built Vite manifest without a development server
  and that the application can write to the configured session and cache paths.
- **Symfony:** the wrapper recognizes `symfony/framework-bundle` or `bin/console`.
  For Encore, check `public/build/entrypoints.json` and ensure the selected
  environment has a writable cache directory.

If the app has no Node build step, skip the npm commands. With dependencies
installed, `surface wrap . --prepare --build-assets` invokes `npm run build`.

## Package and test

```sh
surface build . ../site.surface
```

Test login, a POST form, uploads and a generated download with the development
server stopped. A bundle does not provision a remote database, queue workers or
service credentials. Local `.env` files are excluded. Avoid hard-coded localhost
ports: the launcher chooses a loopback port for the session.

Need a native shell around a web route? See [Hybrid navigation](/wiki/Hybrid).
