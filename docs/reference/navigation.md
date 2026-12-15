---
editLink: false
---

# Navigation & overlays

[All components](./components) · Linux SDK 0.4.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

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

**Props:** `open`, `disabled`, `presentation`, `offset`, `margin`, `popupClass`, `popupStyle`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `grabber`, `grabberClass`, `grabberStyle`, `grabberAccessibilityLabel`, `items`, `title`

**Children:** `children`

**Slots:** `grabberContent`, `trigger`, `preview`

**Events:** `openChange`, `open`, `close`, `cancel`, `position`, `select`, `previewPress`

## Dialog

`core-primitive`

**Props:** `open`, `animation`, `presentation`, `closeOnEscape`, `closeOnBackdropPress`, `autoFocus`, `supportedOrientations`, `statusBar`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `cancel`, `press`, `pressDown`, `pressUp`, `focus`, `blur`

## HoverCard

`nsh-base`

**Props:** `open`, `defaultOpen`, `openDelay`, `closeDelay`, `placement`, `align`, `offset`, `margin`, `popupClass`, `popupStyle`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`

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

**Props:** `open`, `defaultOpen`, `presentation`, `placement`, `align`, `offset`, `margin`, `popupClass`, `popupStyle`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `grabber`, `grabberClass`, `grabberStyle`, `grabberAccessibilityLabel`

**Children:** `children`

**Slots:** `grabberContent`, `trigger`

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

**Props:** `title`, `headerVisible`, `headerLargeTitle`, `headerTransparent`, `supportedOrientations`, `statusBar`, `popOnBack`, `popOnSwipe`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `backPress`, `dismiss`, `press`, `pressDown`, `pressUp`, `focus`, `blur`

## NavStack

`core-primitive`

**Props:** `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `press`, `pressDown`, `pressUp`, `focus`, `blur`

## Popover

`nsh-base`

**Props:** `open`, `defaultOpen`, `placement`, `align`, `offset`, `margin`, `closeOnEscape`, `closeOnPressOutside`, `popupClass`, `popupStyle`, `anchor`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`

**Children:** `children`

**Slots:** `trigger`

**Events:** `openChange`, `open`, `close`, `cancel`, `position`

## Sheet

`nsh-base`

**Props:** `open`, `defaultOpen`, `side`, `closeOnEscape`, `closeOnBackdropPress`, `closeOnSwipe`, `autoFocus`, `detents`, `detent`, `defaultDetent`, `grabber`, `grabberClass`, `grabberStyle`, `grabberAccessibilityLabel`, `footerClass`, `footerStyle`, `popupClass`, `popupStyle`, `backdropClass`, `backdropStyle`, `accessibilityLabel`

**Children:** `children`

**Slots:** `grabberContent`, `footer`

**Events:** `openChange`, `open`, `close`, `cancel`, `detentChange`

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

**Props:** `items`, `selectedIndex`, `hidden`

**Events:** `change`

## Tabs

`nsh-base`

**Props:** `orientation`, `indicatorClass`, `indicatorStyle`, `accessibilityLabel`

**Children:** `children`

## Toast

`nsh-base`

**Props:** `transitionStatus`, `startingClass`, `endingClass`, `swipingClass`, `swipeDirection`, `swipeThreshold`, `accessibilityLabel`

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
