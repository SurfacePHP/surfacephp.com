---
editLink: false
---

# Layout & windows

[All components](./components) · Linux SDK 0.4.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

Properties are optional unless marked required. Pass event names as keys in `handlers`.

## DockArea

`nsh-base`

**Props:** `layout`, `defaultLayout`, `locked`, `compact`, `panels`, `groupClass`, `groupStyle`, `tabBarClass`, `tabBarStyle`, `tabClass`, `tabStyle`, `contentClass`, `contentStyle`, `dropIndicatorClass`, `dropIndicatorStyle`, `handleClass`, `handleStyle`, `handleThumbClass`, `handleThumbStyle`, `handleAccessibilityLabel`, `dockClass`, `dockStyle`, `drawerClass`, `drawerStyle`, `sheetClass`, `sheetStyle`, `backdropClass`, `backdropStyle`

**Render callbacks:** `renderPanel`, `renderTab`, `renderToolbar`, `renderTabBarPrefix`, `renderDropIndicator`, `renderDock`, `renderEmpty`, `renderDragPreview`, `renderHandle`

**Events:** `layoutChange`, `panelActiveChange`, `panelRemove`, `zoomChange`, `dockOpenChange`

**Methods:** `layout()`, `addPanel(panel, placement?, size?)`, `removePanel(panel)`, `closePanel(panel)`, `movePanel(panel, target)`, `splitAt(group, panel, side)`, `selectPanel(panel)`, `selectTab(group, index)`, `toggleDock(placement)`, `setDockOpen(placement, open)`, `setDockSize(placement, size)`, `toggleZoom(group?)`, `zoomedGroup()`, `groupOf(panel)`

## List

`core-primitive`

**Props:** `estimatedItemSize`, `columns`, `horizontal`, `inverted`, `rowGap`, `columnGap`, `contentPadding`, `scrollbar`, `followEnd`, `testID`

**Events:** `scroll`, `loadMore`, `loadMoreAtStart`, `viewableItemsChange`

## Native

`core-primitive`

**Props:** `name`, `component`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `native`, `press`, `pressDown`, `pressUp`, `focus`, `blur`

## Overlay

`core-primitive`

**Props:** `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `press`, `pressDown`, `pressUp`, `focus`, `blur`

## ResizablePanel

`nsh-base`

**Props:** `size`, `minSize`, `maxSize`, `fixed`, `visible`

**Children:** `children`

**Events:** `resize`

## ResizablePanelGroup

`nsh-base`

**Props:** `axis`, `disabled`, `handleClass`, `handleStyle`, `handleThumbClass`, `handleThumbStyle`, `handleAccessibilityLabel`

**Children:** `children`

**Render callbacks:** `renderHandle`

**Events:** `resize`

## Scroll

`core-primitive`

**Props:** `horizontal`, `scrollbar`, `zoom`, `zoomable`, `centerContent`, `bouncesZoom`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `scroll`, `press`, `pressDown`, `pressUp`, `focus`, `blur`

## Scrollbar

`nsh-base`

**Props:** `scroll`, `axis`, `mode`, `motion`, `minThumbLength`, `thumbClass`, `thumbStyle`, `accessibilityLabel`

## SplitView

`nsh-base`

**Props:** `columnVisibility`

**Slots:** `sidebar`, `content`, `detail`

**Events:** `columnVisibilityChange`

## TitleBar

`nsh-base`

**Children:** `children`

## View

`core-primitive`

**Props:** `sharedElement`, `sharedBounds`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `backProgress`, `press`, `pressDown`, `pressUp`, `focus`, `blur`

## WebView

`core-primitive`

**Props:** `url`, `src`, `html`, `baseUrl`, `javaScriptEnabled`, `scrollable`, `userAgent`, `allowOrigin`, `allowNavigation`, `injectedJavaScript`, `injectedJavaScriptBeforeContent`, `incognito`, `zoomable`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `load`, `error`, `message`, `press`, `pressDown`, `pressUp`, `focus`, `blur`

## Window

`core-primitive`

**Props:** `title`, `id`, `open`, `width`, `height`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`
