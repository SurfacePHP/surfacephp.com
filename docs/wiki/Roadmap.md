# Roadmap and 1.x support

[SurfacePHP 1.0.0 Stable](https://github.com/SurfacePHP/surface/releases/tag/v1.0.0)
was released on **January 1, 2027**. The SDK, Studio, Go, Dev Client,
[plugin skeleton](https://github.com/SurfacePHP/plugin-skeleton/tree/v1.0.0)
and official plugins start at 1.0.0. Each component can receive independent updates.
Check `versions.json` in the full kit for the exact combination.

## Support for 1.x

The 1.x line receives 12 months of support from release.

| Period | Scope |
| --- | --- |
| January–June 2027 | New features, updates, optimizations and fixes |
| July–December 2027 | Bug fixes, security patches and stability improvements |

## What shipped in 1.0.0

- [Studio](/studio) ships in each desktop SDK. Create a project, run it,
  add packages, check changes and export local builds.
- [100 plugins](/catalog) cover device APIs, payments, media, offline data
  and PHP utilities. Choose from the [84 main](/catalog?collection=main)
  or [16 extra](/catalog?collection=extra) plugins.
- NSH 0.12.0 updates text layout, virtual lists, GPU scheduling and accessibility.
  Explore the [native API](/wiki/Native-API).
- [Build](/guide/build) for Linux, Windows, macOS, Android and iOS.
  Pair [Surface Go](/go) for quick previews or [build a client](/wiki/Dev-Client)
  with your own native modules.

## Upgrading

Back up the app, data and lock file. [Install the new kit](/guide/install)
in a fresh directory. Review [plugin changes](/guide/plugins#update-a-project)
before updating. Rebuild native apps and clients. Keep the original SDK and
project backup together for rollback.

Use local Studio builds. Remote builds require a separately signed checksum
manifest which is unavailable for 1.0.0. See the [release notes](https://github.com/SurfacePHP/surface/releases/tag/v1.0.0),
[migration instructions](https://github.com/SurfacePHP/surface/blob/v1.0.0/docs/migration-1.0.md)
and [compatibility policy](https://github.com/SurfacePHP/surface/blob/v1.0.0/docs/compatibility.md).
