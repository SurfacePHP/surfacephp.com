---
title: Overview
description: Choose native PHP components, wrap a website, or combine both. Learn to test, preview and package your app.
---

# SurfacePHP documentation

**1.0.0 Stable** · [Install SDK and Studio](/guide/install) · [100 plugins](/catalog) · [Release and 1.x support](./Roadmap.md)

SurfacePHP runs PHP inside desktop and mobile applications. Start with a
native window, or use a system WebView to keep an existing website's routes,
templates and JavaScript.

## Choose a starting point

| I want to… | Start here |
| --- | --- |
| Build a new interface in PHP | [Run your first app](./Getting-Started.md) |
| Run projects and manage builds in a local dashboard | [Open Surface Studio](./Surface-Studio.md) |
| Package Laravel, Symfony or plain PHP | [Wrap a website](/guide/web) |
| Mix a native shell with web screens | [Create a Hybrid project](./Hybrid.md) |
| Try a project on an Android phone | [Pair Surface Go](./Surface-Go.md) |
| Preview your own native plugins on mobile | [Pair Surface Dev Client](./Dev-Client.md#pair-your-device) |
| Access the camera, clipboard or device | [Install a plugin](/guide/plugins) |

## How a native app works

`app.php` registers a root node or a function that builds one. SurfacePHP
turns that tree into a snapshot. The native renderer draws it and sends
events back to PHP using each node's ID. Your handler updates state, and
the next snapshot reflects the change.

For example, a music player can keep the volume in a `Signal`. The slider
writes to it, and both a text label and a progress indicator read from it.
Try the [volume example](/guide/signals) to see the whole cycle.

In **Web Mode**, PHP handles HTTP requests on the computer and the WebView
renders HTML. In **Surface Go**, PHP runs on the development machine while
the Android client renders the native UI. Neither path requires a public web server.

## Learn by building

1. [Install the SDK](/guide/install) and open the starter window.
2. [Compose a layout](/guide/layout) and [validate a form](/guide/forms).
3. [Navigate between screens](/guide/navigation), then [save a preference](/guide/storage).
4. [Check the app without a window](/guide/testing) and [build a bundle](/guide/build).

## Look something up

The **1.0.0** reference includes the [CLI](/guide/cli), [123 native components](/reference/components),
[256 service names](/reference/services) and [module and class signatures](/reference/bindings).
Use **Ctrl K** or **⌘ K** to search by component, method or plugin name.

For a different SDK version, compare `surface --version` and `surface --nsh-api`
with the [release notes](https://github.com/SurfacePHP/surface/releases).
The [roadmap](./Roadmap.md) covers 1.x support and migration.
