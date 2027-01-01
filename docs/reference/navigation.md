---
editLink: false
---

# Navigation & overlays

[All components](./components) · Linux SDK 1.0.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

Properties are optional unless marked required. Pass event names as keys in `handlers`.

## Accordion

`nsh-base`

**Props:** `value`, `multiple`, `disabled`

**Children:** `children`

**Events:** `change`

## AccordionHeader

`nsh-base`

**Props:** `level`

**Children:** `children`

## AccordionItem

`nsh-base`

**Props:** `value (required)`, `disabled`

**Children:** `children`

## AccordionPanel

`nsh-base`

**Props:** `reveal`, `revealSpring`, `keepMounted`, `accessibilityLabel`

**Children:** `children`

## AccordionTrigger

`nsh-base`

**Props:** `expandedStyle`, `accessibilityLabel`

**Children:** `children`

## Carousel

`nsh-base`

**Props:** `index`, `defaultIndex`, `axis`, `looping`, `accessibilityLabel`

**Children:** `children`

**Events:** `change`, `dragStart`, `dragEnd`, `focus`, `blur`

## CarouselContent

`nsh-base`

**Children:** `children`

## CarouselItem

`nsh-base`

**Props:** `accessibilityLabel`

**Children:** `children`

## CarouselNext

`nsh-base`

**Props:** `accessibilityLabel`

**Children:** `children`

## CarouselPagination

`nsh-base`

**Props:** `accessibilityLabel`, `indicatorClass`, `indicatorStyle`

**Children:** `children`

## CarouselPaginationItem

`nsh-base`

**Props:** `index (required)`, `selectedStyle`, `accessibilityLabel`

**Children:** `children`

## CarouselPrevious

`nsh-base`

**Props:** `accessibilityLabel`

**Children:** `children`

## Collapsible

`nsh-base`

**Props:** `open`, `reveal`, `revealSpring`

**Children:** `children`

**Slots:** `content`

## Command

`nsh-base`

**Props:** `items`, `query`, `defaultQuery`, `searchable`, `filterable`, `placeholder`, `autoFocus`, `loading`, `separator`, `accessibilityLabel`, `searchAccessibilityLabel`, `searchBarClass`, `searchBarStyle`, `searchClass`, `searchStyle`, `listClass`, `listStyle`, `itemClass`, `itemStyle`, `groupClass`, `groupStyle`, `separatorClass`, `separatorStyle`

**Slots:** `header`, `footer`, `empty`, `searchPrefix`, `searchSuffix`

**Render callbacks:** `renderItem`, `renderGroup`

**Events:** `select`, `highlightChange`, `queryChange`, `cancel`

**Methods:** `focus()`, `highlight(id)`, `matchedCount()`

## ContextMenu

`nsh-base`

**Props:** `open`, `disabled`, `presentation`, `offset`, `margin`, `closeOnPressOutside`, `popupClass`, `popupStyle`, `popupMacos`, `popupWindows`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `grabber`, `grabberClass`, `grabberStyle`, `grabberAccessibilityLabel`, `items`, `title`

**Children:** `children`

**Slots:** `grabberContent`, `header`, `trigger`, `preview`

**Events:** `openChange`, `open`, `close`, `cancel`, `position`, `select`, `previewPress`

## Dialog

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animation`, `animations`, `autoFocus`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `closeOnBackdropPress`, `closeOnEscape`, `closeOnSwipe`, `copyText`, `defaultDetent`, `delayLongPress`, `detent`, `detents`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `grabber`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `largestUndimmedDetent`, `nativeID`, `open`, `pan`, `panActivation`, `pinch`, `presentation`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `statusBar`, `statusBarTranslucent`, `style`, `supportedOrientations`, `testID`, `tooltip`, `transitionShader`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `cancel`, `close`, `contextMenu`, `detentChange`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `open`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

## HoverCard

`nsh-base`

**Props:** `open`, `defaultOpen`, `openDelay`, `closeDelay`, `placement`, `align`, `offset`, `margin`, `popupClass`, `popupStyle`, `popupMacos`, `popupWindows`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`

**Children:** `children`

**Slots:** `trigger`

**Events:** `openChange`, `open`, `close`, `position`

## Link

`nsh-base`

**Props:** `href`, `title`, `openWith`, `disabled`, `current`, `accessibilityLabel`, `accessibilityHint`, `hitSlop`

**Children:** `children`

**Events:** `open`, `press`

## Menu

`nsh-base`

**Props:** `open`, `defaultOpen`, `presentation`, `placement`, `align`, `offset`, `margin`, `closeOnPressOutside`, `popupClass`, `popupStyle`, `popupMacos`, `popupWindows`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `grabber`, `grabberClass`, `grabberStyle`, `grabberAccessibilityLabel`

**Children:** `children`

**Slots:** `grabberContent`, `header`, `trigger`

**Events:** `openChange`, `open`, `close`, `cancel`, `position`

## MenuBar

`nsh-base`

**Props:** `titleClass`, `popupClass`, `itemClass`, `shortcutClass`, `checkClass`, `separatorClass`

## MenuButton

`nsh-base`

**Props:** `items`, `title`, `disabled`, `accessibilityLabel`, `accessibilityHint`

**Children:** `children`

**Events:** `select`

## MenuItem

`nsh-base`

**Props:** `disabled`, `destructive`, `checked`, `checkedStyle`, `role`, `closeOnSelect`, `accessibilityLabel`, `accessibilityDescription`, `indicatorClass`, `indicatorStyle`

**Children:** `children`

**Slots:** `indicator`

**Events:** `select`

## MenuSeparator

`nsh-base`

## NavPage

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animation`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `contentBackground`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `headerBackTitle`, `headerBackVisible`, `headerBackgroundOnScroll`, `headerClass`, `headerLargeTitle`, `headerLeftItems`, `headerLeftSymbol`, `headerLeftSystemItem`, `headerRightItems`, `headerRightSymbol`, `headerRightSystemItem`, `headerShadowVisible`, `headerStyle`, `headerTitleAlign`, `headerTransparent`, `headerVisible`, `hidesBottomBarWhenPushed`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `nativeID`, `pan`, `panActivation`, `pinch`, `popOnBack`, `popOnSwipe`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `statusBar`, `style`, `supportedOrientations`, `testID`, `title`, `tooltip`, `transitionShader`, `windowControl`, `windowDrag`, `windowResize`, `zoomTransition`

**Events:** `accessibilityAction`, `auxClick`, `backPress`, `blur`, `contextMenu`, `dismiss`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `gestureCancel`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `transitionEnd`, `transitionStart`, `wheel`

## NavStack

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `nativeID`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `style`, `testID`, `tooltip`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

## Popover

`nsh-base`

**Props:** `open`, `defaultOpen`, `placement`, `align`, `offset`, `margin`, `closeOnEscape`, `closeOnPressOutside`, `popupClass`, `popupStyle`, `popupMacos`, `popupWindows`, `anchor`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`

**Children:** `children`

**Slots:** `trigger`

**Events:** `openChange`, `open`, `close`, `cancel`, `position`

## ScreenEffect

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `maxSampleOffset`, `nativeID`, `pan`, `panActivation`, `paused`, `pinch`, `pressedStyle`, `progress`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `shader`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `source`, `style`, `testID`, `tooltip`, `uniforms`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

## ScreenTransition

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `duration`, `element`, `elevation`, `expandedStyle`, `fallback`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `maxSampleOffset`, `nativeID`, `pan`, `panActivation`, `paused`, `pinch`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `shader`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `source`, `style`, `testID`, `tooltip`, `uniforms`, `value`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

## Sheet

`nsh-base`

**Props:** `open`, `defaultOpen`, `side`, `closeOnEscape`, `closeOnBackdropPress`, `closeOnSwipe`, `autoFocus`, `detents`, `detent`, `defaultDetent`, `grabber`, `grabberClass`, `grabberStyle`, `grabberAccessibilityLabel`, `footerClass`, `footerStyle`, `popupClass`, `popupStyle`, `backdropClass`, `backdropStyle`, `accessibilityLabel`

**Children:** `children`

**Slots:** `grabberContent`, `footer`

**Events:** `openChange`, `open`, `close`, `cancel`, `detentChange`

## ShortcutInput

`nsh-base`

**Props:** `value`, `defaultValue`, `placeholder`, `disabled`, `accessibilityLabel`

**Events:** `change`, `focus`, `blur`

## Submenu

`nsh-base`

**Props:** `open`, `disabled`, `offset`

**Children:** `children`

**Slots:** `trigger`, `back`

**Events:** `openChange`

## Tab

`nsh-base`

**Props:** `selected`, `disabled`, `selectedStyle`, `accessibilityLabel`, `accessibilityDescription`, `hitSlop`

**Children:** `children`

**Events:** `press`

## TabBar

`nsh-mobile`

**Props:** `items`, `selectedIndex`, `hidden`, `labelVisibility`

**Events:** `change`

## Tabs

`nsh-base`

**Props:** `orientation`, `indicatorClass`, `indicatorStyle`, `accessibilityLabel`

**Children:** `children`

## Toast

`nsh-base`

**Props:** `transitionStatus`, `startingClass`, `endingClass`, `swipingClass`, `swipeDirection`, `swipeThreshold`, `accessibilityLabel`, `role`

**Children:** `children`

**Events:** `dismissRequest`

## ToastStack

`nsh-base`

**Props:** `motion`, `placement`, `closeOnEscape`

**Children:** `children`

**Events:** `expandedChange`, `cancel`

## Toolbar

`nsh-base`

**Props:** `axis`, `disabled`, `accessibilityLabel`

**Children:** `children`

## ToolbarGroup

`nsh-base`

**Props:** `disabled`, `accessibilityLabel`

**Children:** `children`

## ToolbarSeparator

`nsh-base`

## Tooltip

`nsh-base`

**Props:** `open`, `defaultOpen`, `placement`, `align`, `offset`, `margin`, `delay`, `disabled`, `startingClass`, `startingStyle`, `endingClass`, `endingStyle`

**Children:** `children`

**Events:** `openChange`, `open`, `close`
