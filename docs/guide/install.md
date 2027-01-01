# Install the SDK

**SurfacePHP 1.0.0 Stable** includes the CLI, PHP runtime, project templates
and [Surface Studio](/studio). Use the full kit for offline plugin installation
and native libraries. To try the CLI online, use the [shell installer](#shell-installer).

## Choose a build

| Host | Full kit with Studio and 84 plugins |
| --- | --- |
| Linux x86-64 | [Linux x64 ZIP](https://github.com/SurfacePHP/surface/releases/download/v1.0.0/SurfacePHP-1.0.0-linux-x64.zip) |
| Windows x86-64 | [Windows x64 ZIP](https://github.com/SurfacePHP/surface/releases/download/v1.0.0/SurfacePHP-1.0.0-windows-x64.zip) |
| Apple silicon, macOS 14+ | [macOS ARM64 ZIP](https://github.com/SurfacePHP/surface/releases/download/v1.0.0/SurfacePHP-1.0.0-macos-arm64.zip) |

1. Choose the computer running the CLI. Verify the ZIP against [SHA256SUMS](https://github.com/SurfacePHP/surface/releases/download/v1.0.0/SHA256SUMS).
2. Extract the entire kit to a permanent folder. Keep it there for plugins and updates.
3. Follow `START-HERE.md` in that folder. On Linux, run `sh start-studio.sh`.
   On Windows and macOS, use the included installer with a new destination.
   Add the installed SDK directory to `PATH` for the commands below.

Windows requires the Visual C++ x64 runtime. The binaries lack production
Authenticode signatures. macOS builds use development signatures and have
not been notarized. See [compatibility and prerequisites](https://github.com/SurfacePHP/surface/blob/v1.0.0/docs/compatibility.md).

For mobile previews use [Surface Go](/go) or a [custom Dev Client](/dev-client).
See [install a plugin](/guide/plugins) to enable the additional 16 packages.

## Shell installer

On Linux or macOS, use a shell with `curl`, `unzip` and a SHA-256 utility:

```sh
curl -fsSL https://surfacephp.com/install | sh
```

The [installer](https://surfacephp.com/install) selects an archive for the
host, checks its SHA-256 and extracts it into `~/.surfacephp/sdk`. If the
command is not on your path, try `~/.local/bin/surface --version`. Add
`~/.local/bin` to your shell's `PATH` if that works.

For plugin management after online installation, set `SURFACE_LOCAL_RELEASE`
to the absolute path of the [extracted full kit](/guide/plugins#main-catalog).

## Composer

For PHP 8.4.1+ projects with a custom Composer setup, see the
[dependency migration guide](https://github.com/SurfacePHP/surface/blob/v1.0.0/docs/migration-1.0.md#choose-the-projects-dependency-workflow).

## Manual installation

Use the [full kit](#choose-a-build) and install into a fresh SDK directory.
The smaller `surface-sdk-*` ZIPs are payloads for the installer and updater.

## Verify the installation

```sh
surface --version
surface --help
```

The first command prints the active SDK version. The second lists
what your platform supports. If the version differs from the one you just
installed, check `type -a surface` or `Get-Command surface -All` for another launcher.

## Upgrade or roll back

Stop Studio with **Ctrl+C** first. For a standalone SDK, run
`surface upgrade --check` to inspect the release channel. `surface upgrade`
updates the SDK and bundled Studio together. `surface upgrade --rollback`
restores the previous installation if available. Project files and Studio
data stay in place.

Before moving to 1.0, back up the project, data and lock file. Install the
new kit alongside the previous version. Review [plugin updates](/guide/plugins#update-a-project)
and rebuild native apps. See [migration and support](/wiki/Roadmap).

Continue to [your first app](/wiki/Getting-Started).
