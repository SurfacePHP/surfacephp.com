---
description: Start Surface Studio, run a PHP project, build a desktop ZIP locally or on GitHub Actions, and connect a coding agent over MCP.
---

# Surface Studio

Surface Studio 1.0.0 is a free, [open-source](https://github.com/SurfacePHP/studio/tree/v1.0.0)
dashboard that runs on your computer. You can create an app, test it and
download a desktop build without an account.

## Start Studio

[Download the SDK with Studio](/studio#install). Choose the operating system
of the computer you're using, even if you plan to build for another one.
The download includes PHP and the compiled dashboard. You don't need to
install PHP, Composer or Bun to launch it.

If `surface` is on your `PATH`, run:

```sh
surface studio
```

For a ZIP, extract the entire archive and open a terminal beside the launcher:

| Computer | Command |
| --- | --- |
| Linux x64 or Apple silicon Mac | `./surface studio` |
| Windows x64 (PowerShell) | `.\surface.cmd studio` |

For a [full kit](/guide/install#choose-a-build), follow `START-HERE.md` in the
extracted folder instead. The kit includes the main plugin catalog.

Studio opens [127.0.0.1:8731](http://127.0.0.1:8731/) in your browser.
Use `surface studio --no-open` to open the page yourself. Keep the terminal
running. Closing the tab leaves Studio active. Press **Ctrl+C** in the
terminal to stop it.

## Run your first project

1. Choose **New project** and give the starter app a new folder. If you
   already have the [counter app](./Getting-Started.md), choose **Import**,
   then **Browse** and select the folder containing `app.php`. Web projects
   use the folder containing `surface.web.json`.
2. Open the project and choose **Check project**. Select the task in
   **Recent activity** to inspect the result.
3. Choose **Run locally**. Click **Increment** in the starter window and
   check that the counter changes.
4. Stop the task before you build. Studio runs one local task at a time.

Only open projects you trust. Checks and builds execute code as your user.
Installing from **Plugins** changes project files directly. Configure the
[plugin catalogs](/guide/plugins) in the same shell before starting Studio.

![Studio overview showing a successful project check and desktop build](/studio/Overview.webp)

To try the app on Android, open **Surface Go** in Studio. For USB, run the
`adb reverse` command shown in the task log. For Wi-Fi, select the computer's
private address on a trusted network. Scan the QR code in [Surface Go](./Surface-Go.md)
and keep the preview task running while you edit.

## Build a desktop ZIP

Save your app name, ID and version in **Project settings**. Each job uses
the settings saved when you queued it. If you change a setting, start a new build.

1. Open **Builds** and select the ZIP for your desktop OS.
2. Under **Build with**, choose **This computer** and click **Start build**.
3. Open the completed task, choose **Download** and extract the ZIP before
   launching the app. Keep its files together.

Local builds use your working files, including changes you haven't committed.
Packaging requires `zip` on Linux, `tar.exe` on Windows or `ditto` on macOS.

![Studio build settings with local and GitHub Actions options](/studio/Builds.webp)

## Build on GitHub Actions

::: warning 1.0.0 release
Use **This computer** for 1.0.0. The remote workflow requires a separately
signed `SHA256SUMS.sig`, which is unavailable for this release. Keep signature
verification enabled. The instructions below apply to signed channels.
:::

To make a Windows ZIP from Linux, for example, select **Windows** as the
target and **GitHub Actions** as the build location. The runner builds the
pushed branch. Local edits, environment files and signing keys stay on
your computer unless you commit them.

1. Install [GitHub CLI](https://cli.github.com/), run `gh auth login` and
   enable Actions in the app repository. Your account needs permission to
   start workflows and read runs.
2. Save `owner/repository` and the branch in **Project settings > GitHub**.
3. In **Builds**, choose **GitHub Actions** and **Create workflow**. Review
   `.github/workflows/surface-build.yml`, including its pinned SDK version.
   The template expects a native app at the repository root. Add any
   dependency installation steps your app needs.
4. Commit and push the workflow to the default branch and the branch
   you're building. Studio leaves existing workflow files untouched.
5. Choose **Start build**. Follow the run link or open the completed task
   in Studio to download the artifact.

**Stop tracking** stops local monitoring. Cancel the run on GitHub to stop
runner usage. GitHub's billing and artifact retention limits apply.

## Mobile builds and signing

| Target | Requirements |
| --- | --- |
| Android APK or AAB | Local builds need Linux, the SDK's Android template, Android 36 build tools and a JDK. Set `BUNDLETOOL_JAR` to the absolute bundletool JAR path for AAB. |
| iOS Simulator ZIP | Use a macOS runner. The output runs in the Apple silicon simulator. |
| iPhone IPA (experimental) | Local builds need macOS, Xcode, `SURFACE_SOURCE_ROOT` pointing to a prepared SDK source checkout, a signing identity, provisioning profile and matching entitlements. |

Development APKs use a debug key. Development AABs are unsigned. For local
production Android builds, configure the keystore and alias, then set
`STUDIO_STORE_PASS` and, if needed, `STUDIO_KEY_PASS` before starting Studio.
Keep key files outside the repository. For remote builds, configure
[GitHub signing secrets](https://github.com/SurfacePHP/studio#cross-platform-builds)
on trusted branches. Store uploads are separate steps that require Fastlane
and store credentials.

## Connect a coding agent

Open **MCP**, select your client and choose **Test server**. The test
checks local access without changing the client's configuration.

- For Claude Code or Codex, use **Copy command** and run it once in a terminal.
- For OpenCode, Cursor, Claude Desktop or VS Code, use **Copy config** and
  merge the entry into the indicated configuration file.

Restart the client. Ask it to list projects, find the last failed job and
read its log. Access starts read-only. Enable **Allow checks and builds**
only for trusted clients and projects. This also permits builds with the
saved signing profile.

For a single task, **Copy for agent** masks common credentials. Review the
report before sharing it. **Copy log** includes raw output. Both show up to
the latest 64 KiB.

## Updates and local data

Stop Studio before [upgrading the SDK](/guide/install#upgrade-or-roll-back).
The standard SDK and Studio update together. A rollback restores the
previous SDK, including Studio only if that SDK contained it.

Studio keeps settings, logs and builds in `~/.surfacephp/studio` on Linux
and macOS or `%USERPROFILE%\.surfacephp\studio` on Windows. Set
`SURFACE_STUDIO_DATA` before launch to change that directory. Removing a
project from Studio deletes its history and logs but leaves source files
and build outputs on disk.

The **Updates** screen is for your app's signed images, CSS and WOFF2
fonts. It cannot update PHP or native code. See the
[asset feed guide](https://github.com/SurfacePHP/studio#static-asset-updates)
for client integration, publishing over HTTPS and rollback.
