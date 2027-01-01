---
editLink: false
---

# Native services

Linux SDK 1.0.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

Pass the full, case-sensitive name to `Nsh::call()`. For example, inside a button handler:

```php
\Surface\Nsh::call('Platform.info', then: function ($info, $error) use ($label) {
    $label->set($error ?? $info['os']);
});
```

Here `$label` is a [string signal](/guide/signals). For module exports and object
methods see [Modules & classes](./bindings).

## Accessibility

`Accessibility.announce`, `Accessibility.isScreenReaderEnabled`, `Accessibility.isReduceMotionEnabled`, `Accessibility.readsActiveDescendants`, `Accessibility.setAccessibilityFocus`

## AlertDialog

`AlertDialog.show`

## Animation

`Animation.create`, `Animation.dispose`, `Animation.set`, `Animation.stop`, `Animation.value`, `Animation.timing`, `Animation.spring`, `Animation.setOffset`, `Animation.flattenOffset`, `Animation.extractOffset`, `Animation.decay`, `Animation.keyframes`, `Animation.derive`, `Animation.compose`, `Animation.startComposition`, `Animation.stopComposition`, `Animation.resetComposition`, `Animation.disposeComposition`, `Animation.motionPresets`, `Animation.motionPlay`, `Animation.motionStop`, `Animation.motionReset`, `Animation.motionDispose`

## App

`App.info`, `App.dataDirectory`, `App.nextSecondInstance`, `App.logFile`, `App.nextOpenFiles`

## AppSettings

`AppSettings.available`, `AppSettings.open`

## Appearance

`Appearance.getColorScheme`, `Appearance.setColorScheme`

## Application

`Application.quit`, `Application.setQuitMode`, `Application.setQuitRequestOptions`, `Application.cancelQuitRequest`, `Application.restart`

## AudioPlayer

`AudioPlayer.available`, `AudioPlayer.create`, `AudioPlayer.play`, `AudioPlayer.pause`, `AudioPlayer.preload`, `AudioPlayer.seek`, `AudioPlayer.setSettings`, `AudioPlayer.getSettings`, `AudioPlayer.next`, `AudioPlayer.close`

## BackHandler

`BackHandler.exitApp`

## Camera

`Camera.available`, `Camera.takePhoto`

## Canvas

`Canvas.render`, `Canvas.hitTest`, `Canvas.measureText`

## Class

`Class.new`, `Class.call`, `Class.static`, `Class.get`, `Class.set`, `Class.dispose`

## Clipboard

`Clipboard.readText`, `Clipboard.writeText`, `Clipboard.write`, `Clipboard.hasText`, `Clipboard.readImage`, `Clipboard.writeImage`, `Clipboard.hasImage`, `Clipboard.readFiles`

## ColorPicker

`ColorPicker.canPick`, `ColorPicker.pick`

## Component

`Component.call`

## Desktop

`Desktop.displays`, `Desktop.display`, `Desktop.setMenuBar`, `Desktop.performMenuRole`, `Desktop.launch`, `Desktop.setDockMenu`, `Desktop.applicationMenu`, `Desktop.setApplicationMenu`, `Desktop.popupMenu`, `Desktop.setTray`, `Desktop.launchAtLogin`, `Desktop.setLaunchAtLogin`, `Desktop.registerGlobalShortcut`, `Desktop.unregisterGlobalShortcut`, `Desktop.unregisterAllGlobalShortcuts`

## Dimensions

`Dimensions.get`

## Element

`Element.focus`, `Element.focusInPlace`, `Element.blur`, `Element.clearSelection`, `Element.selectAll`, `Element.listenMouseMove`, `Element.listenScroll`, `Element.listenWheel`, `Element.setSelection`, `Element.insertText`, `Element.setAccessibilityFocus`, `Element.scrollTo`, `Element.scrollBy`, `Element.scrollToEnd`, `Element.scrollToOffset`, `Element.measure`, `Element.measureScrollPosition`, `Element.textContent`, `Element.layoutRtl`, `Element.reload`, `Element.goBack`, `Element.goForward`, `Element.stopLoading`, `Element.seek`, `Element.transitionTime`, `Element.focusBack`, `Element.focusPast`, `Element.focusBackOrigin`, `Element.cancelPress`, `Element.commitComposition`, `Element.openEditMenu`, `Element.closeEditMenu`, `Element.animateLayout`, `Element.injectJavaScript`, `Element.evaluate`, `Element.postMessage`, `Element.sendInput`, `Element.load`, `Element.command`, `Element.pressAt`, `Element.hoverAt`, `Element.scrollToIndex`, `Element.zoomTo`, `Element.reveal`

## FileDialog

`FileDialog.open`, `FileDialog.save`, `FileDialog.openPath`, `FileDialog.revealPath`, `FileDialog.moveToTrash`

## Fps

`Fps.enabled`, `Fps.stats`, `Fps.setFpsEnabled`, `Fps.setFpsMode`

## Function

`Function.call`, `Function.dispose`

## Haptics

`Haptics.selection`, `Haptics.impact`, `Haptics.notification`

## Image

`Image.getSize`, `Image.prefetch`

## Keyboard

`Keyboard.dismiss`, `Keyboard.keyLabel`, `Keyboard.getHeight`, `Keyboard.getDuration`

## Linking

`Linking.openURL`, `Linking.nextAppURLChange`, `Linking.nextURLFor`, `Linking.nextURL`, `Linking.getAppURL`, `Linking.setAppURL`

## Locale

`Locale.get`, `Locale.set`, `Locale.addTranslations`, `Locale.availableLocales`, `Locale.t`

## Location

`Location.available`, `Location.authorization`, `Location.requestAuthorization`, `Location.current`, `Location.watch`, `Location.next`, `Location.stop`

## Module

`Module.call`, `Module.constant`

## Notifications

`Notifications.getPermission`, `Notifications.requestPermission`, `Notifications.show`, `Notifications.close`, `Notifications.closeAll`, `Notifications.setBadge`, `Notifications.nextPress`

## Photos

`Photos.access`, `Photos.requestAccess`, `Photos.recent`, `Photos.thumbnail`, `Photos.load`, `Photos.loadPicked`, `Photos.presentLimitedPicker`, `Photos.pickerAvailable`, `Photos.nextChange`

## Picker

`Picker.pickImages`, `Picker.pickFiles`

## Platform

`Platform.info`, `Platform.inputModality`, `Platform.roundToNearestPixel`, `Platform.setSnapToWindowMargin`, `Platform.lifecycle`, `Platform.wakeCount`, `Platform.shadersAvailable`

## Push

`Push.available`, `Push.register`, `Push.token`, `Push.getForegroundPresentation`, `Push.setForegroundPresentation`, `Push.getThreadPresentation`, `Push.setThreadPresentation`, `Push.closeThread`, `Push.nextEvent`, `Push.completeBackground`

## Screen

`Screen.keepAwake`, `Screen.navigationBar`, `Screen.immersive`, `Screen.brightness`, `Screen.preventScreenshots`, `Screen.privacyShield`, `Screen.homeIndicatorAutoHidden`, `Screen.pictureInPicture`, `Screen.gestureExclusion`

## Scrollbar

`Scrollbar.setTheme`

## Share

`Share.available`, `Share.show`

## Sound

`Sound.available`, `Sound.load`, `Sound.play`, `Sound.stop`, `Sound.duration`, `Sound.dispose`

## Speech

`Speech.available`, `Speech.recognize`, `Speech.next`, `Speech.stop`, `Speech.abort`

## Text

`Text.measure`

## Theme

`Theme.set`

## WebView

`WebView.isAvailable`, `WebView.acceptDownload`, `WebView.cancelDownload`, `WebView.respondResource`, `WebView.inputAvailable`, `WebView.evaluateAvailable`

## Window

`Window.state`, `Window.titleBar`, `Window.set`, `Window.show`, `Window.hide`, `Window.focus`, `Window.close`, `Window.minimize`, `Window.restore`, `Window.setMode`, `Window.setBounds`, `Window.setPlacement`, `Window.center`, `Window.requestAttention`
