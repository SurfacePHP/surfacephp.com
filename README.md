# [surfacephp.com](https://surfacephp.com)

Public source for the SurfacePHP website, documentation and plugin directory.
For the runtime and CLI, see [SurfacePHP/surface](https://github.com/SurfacePHP/surface).

## Run locally

Use Node.js 22 or 24 and npm. A checkout of the SDK is not required.

```sh
cd docs
npm ci
npm run dev
```

`npm run build` checks Markdown links and renders the static site.
`npm run preview` serves the build. To exercise the statistics endpoint, run
`npx wrangler@4.173.1 dev` after building. The static preview uses saved data.

## Edit the site

- `docs/.vitepress` contains the Vue pages, shared layout and navigation.
- `docs/wiki` contains the public guides. Keep existing URLs working.
- `docs/guide` contains task-based tutorials. To refresh `docs/reference`,
  run `surface --nsh-api | node scripts/reference.mjs` from the repository
  root with the Linux 0.4.0 SDK. Update version labels and counts when
  changing SDK versions.
- `apps/surface-go/composer.json` pins the plugin versions shown on the site.
  `plugins/` contains the corresponding upstream README files, banners and licenses.
  Review changes to these files as source code: VitePress compiles Markdown as Vue.
- `docs/stats` reads aggregate public data from GitHub and Packagist.
  The static fallback keeps the site usable when either service is unavailable.
- `installer/install.sh` is published at `/install`. Keep it identical to the
  official release asset and review changes separately from site content.

Open a pull request here for site changes. Report SDK bugs in the
[SDK issue tracker](https://github.com/SurfacePHP/surface/issues).
Maintainers deploy from `docs/` with `npm run deploy` using an authenticated
Cloudflare account. Publishing a Git commit alone does not deploy it.

## License

[MIT](LICENSE). Plugin content retains the license in its respective directory.
The [PHP logo](https://www.php.net/download-logos.php) belongs to the PHP project.
