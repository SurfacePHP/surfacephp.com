# Install the SDK

The desktop SDK contains the CLI, embedded PHP runtime and project templates.
Use **one** of the installation methods below. You do not need Rust or a
compiler to run the starter app from a prebuilt SDK.

## Choose a build

For the local dashboard, [download the SDK with Studio](/studio#install)
and follow the [Studio guide](/wiki/Surface-Studio). While Studio is in
preview, the stable SDK and default shell installer may not include it.

| Host | Latest stable SDK | Launcher |
| --- | --- | --- |
| Linux x86-64 | [Linux x64](https://github.com/SurfacePHP/surface/releases/latest/download/surface-sdk-linux-x64.zip) | `./surface` |
| Apple silicon | [macOS ARM64](https://github.com/SurfacePHP/surface/releases/latest/download/surface-sdk-macos-arm64.zip) | `./surface` |
| Windows x86-64 | [Windows x64](https://github.com/SurfacePHP/surface/releases/latest/download/surface-sdk-windows-x64.zip) | `.\surface.cmd` |

These targets describe the computer running the CLI. To preview on an
Android device, install [Surface Go](/go) on the phone as well.

## Shell installer

On Linux or macOS, use a shell with `curl`, `unzip` and a SHA-256 utility:

```sh
curl -fsSL https://surfacephp.com/install | sh
```

The [installer](https://surfacephp.com/install) selects an archive for the
host, checks its SHA-256 and extracts it into `~/.surfacephp/sdk`. If the
command is not on your path, try `~/.local/bin/surface --version`. Add
`~/.local/bin` to your shell's `PATH` if that works.

## Composer

If you already have PHP 8.4.1 or later and Composer:

```sh
composer global require surfacephp/surface
composer global config bin-dir --absolute
```

Add the printed directory to `PATH`. The global package provides the CLI.
Install plugin packages **inside each application**, not globally.

## Manual installation

Extract a complete [release archive](https://github.com/SurfacePHP/surface/releases)
into its own directory. Keep the launcher next to its libraries, runtime and
templates. From that directory run `./surface --version` or, in Windows
PowerShell, `.\surface.cmd --version`. Add that directory to `PATH` to use
the shorter commands in these guides.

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

For Linux packages, use your package manager or install the newer package.
For AppImage, replace the executable with the new download.

Continue to [your first app](/wiki/Getting-Started).
