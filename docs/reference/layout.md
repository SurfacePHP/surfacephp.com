---
editLink: false
---

# Layout & windows

[All components](./components) · Linux SDK 1.0.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

Properties are optional unless marked required. Pass event names as keys in `handlers`.

## DockArea

`nsh-base`

**Props:** `layout`, `defaultLayout`, `locked`, `compact`, `panels`, `groupClass`, `groupStyle`, `tabBarClass`, `tabBarStyle`, `tabClass`, `tabStyle`, `contentClass`, `contentStyle`, `dropIndicatorClass`, `dropIndicatorStyle`, `handleClass`, `handleStyle`, `handleThumbClass`, `handleThumbStyle`, `handleAccessibilityLabel`, `dockClass`, `dockStyle`, `drawerClass`, `drawerStyle`, `sheetClass`, `sheetStyle`, `backdropClass`, `backdropStyle`

**Render callbacks:** `renderPanel`, `renderTab`, `renderToolbar`, `renderTabBarPrefix`, `renderDropIndicator`, `renderDock`, `renderEmpty`, `renderDragPreview`, `renderHandle`

**Events:** `layoutChange`, `panelActiveChange`, `panelRemove`, `zoomChange`, `dockOpenChange`, `panelDropOutside`

**Methods:** `layout()`, `addPanel(panel, placement?, size?)`, `removePanel(panel)`, `closePanel(panel)`, `movePanel(panel, target)`, `splitAt(group, panel, side)`, `selectPanel(panel)`, `selectTab(group, index)`, `toggleDock(placement)`, `setDockOpen(placement, open)`, `setDockSize(placement, size)`, `toggleZoom(group?)`, `zoomedGroup()`, `groupOf(panel)`

## List

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `alignment`, `backdrop`, `backdropMaterial`, `bounces`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `columnGap`, `columns`, `contentClass`, `contentInset`, `contentOffset`, `contentPadding`, `contentStyle`, `copyText`, `decelerationRate`, `delayLongPress`, `disableIntervalMomentum`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `estimatedItemSize`, `expandedStyle`, `fadingEdgeLength`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `followEnd`, `followEndAnimated`, `hitSlop`, `horizontal`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `inverted`, `keepTouches`, `keyboardDismissMode`, `keyboardShouldPersistTaps`, `maintainVisibleContentPosition`, `nativeID`, `numColumns`, `pagingEnabled`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `pullValue`, `refreshIndicator`, `refreshing`, `ripple`, `role`, `rotation`, `rowGap`, `scrollEdgeElement`, `scrollEventThrottle`, `scrollValue`, `scrollable`, `scrollbar`, `scrollbarInset`, `scrollsToTop`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `smoothWheel`, `snapToAlignment`, `snapToInterval`, `snapToOffsets`, `stickyHeaderIndices`, `stickyHeaderOffset`, `testID`, `tooltip`, `viewabilityConfig`, `viewport`, `wheelLineHeight`, `wheelMomentum`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contentSizeChange`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `loadMore`, `loadMoreAtStart`, `longPress`, `momentumEnd`, `momentumStart`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `prefetch`, `press`, `pressDown`, `pressUp`, `refresh`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `scroll`, `scrollDragEnd`, `scrollDragStart`, `scrollEnd`, `textDrop`, `touch`, `viewableItemsChange`, `wheel`

## Native

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `component`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `name`, `nativeID`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `style`, `testID`, `tooltip`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `native`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

## Overlay

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `align`, `anchor`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `closing`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `escapeOnly`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hint`, `hintOpen`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `margin`, `nativeID`, `offset`, `pan`, `panActivation`, `passSecondaryPress`, `pinch`, `placement`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `style`, `testID`, `tooltip`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `cancel`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `hintHide`, `hintShow`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `position`, `press`, `pressDown`, `pressOutside`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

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

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `bounces`, `bouncesZoom`, `canDrop`, `captureKeys`, `centerContent`, `checkedStyle`, `claimTouches`, `class`, `classList`, `contentInset`, `contentOffset`, `copyText`, `decelerationRate`, `delayLongPress`, `disableIntervalMomentum`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `fadingEdgeLength`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `horizontal`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `keyboardDismissMode`, `keyboardShouldPersistTaps`, `maximumZoomScale`, `minimumZoomScale`, `nativeID`, `pagingEnabled`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `pullValue`, `refreshIndicator`, `refreshing`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `scrollEventThrottle`, `scrollValue`, `scrollable`, `scrollbar`, `scrollbarInset`, `scrollsToTop`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `smoothWheel`, `snapToAlignment`, `snapToInterval`, `snapToOffsets`, `style`, `testID`, `tooltip`, `wheelLineHeight`, `wheelMomentum`, `windowControl`, `windowDrag`, `windowResize`, `zoom`, `zoomScale`, `zoomable`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `momentumEnd`, `momentumStart`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `refresh`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `scroll`, `scrollDragEnd`, `scrollDragStart`, `scrollEnd`, `textDrop`, `touch`, `wheel`

## Scrollbar

`nsh-base`

**Props:** `scroll`, `axis`, `mode`, `motion`, `minThumbLength`, `thumbClass`, `thumbStyle`, `accessibilityLabel`

## SplitView

`nsh-base`

**Props:** `columnVisibility`, `sidebarWidth`, `contentWidth`

**Slots:** `sidebar`, `content`, `detail`

**Events:** `columnVisibilityChange`

## TitleBar

`nsh-base`

**Children:** `children`

## View

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `contextMenu`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hostEvents`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `keyBindings`, `nativeID`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectable`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `style`, `testID`, `tooltip`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `backPress`, `backProgress`, `blur`, `compositionChange`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `host`, `key`, `keyDown`, `keyUp`, `lastWindowClosed`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `quitRequest`, `reopen`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `selectionChange`, `textDrop`, `textInput`, `touch`, `wheel`

## WebView

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `allowNavigation`, `allowOrigin`, `allowsBackForwardNavigationGestures`, `animations`, `backdrop`, `backdropMaterial`, `baseUrl`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `html`, `importantForAccessibility`, `incognito`, `indeterminateStyle`, `injectedJavaScript`, `injectedJavaScriptBeforeContent`, `injectedJavaScriptBeforeContentLoaded`, `javaScriptEnabled`, `keepTouches`, `nativeID`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `scrollable`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `src`, `style`, `testID`, `tooltip`, `url`, `urlSchemes`, `userAgent`, `windowControl`, `windowDrag`, `windowResize`, `zoomable`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `download`, `downloadPending`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `error`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `load`, `loadStart`, `longPress`, `message`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `navigationStateChange`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `processTerminated`, `resourceRequest`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `unavailable`, `wheel`

## Window

`core-primitive`

**Props:** `attributes`, `defaultMode`, `defaultPosition`, `display`, `height`, `id`, `kind`, `modal`, `open`, `parent`, `restoreBounds`, `style`, `testID`, `title`, `width`

**Events:** `closePress`, `openChange`
