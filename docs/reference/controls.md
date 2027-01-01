---
editLink: false
---

# Inputs & controls

[All components](./components) · Linux SDK 1.0.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

Properties are optional unless marked required. Pass event names as keys in `handlers`.

## Button

`nsh-base`

**Props:** `disabled`, `selected`, `selectedStyle`, `busy`, `expanded`, `hasPopup`, `accessibilityLabel`, `accessibilityHint`, `role`, `accessibilityState`, `hitSlop`

**Children:** `children`

**Events:** `press`, `pressDown`, `pressUp`

## Calendar

`nsh-base`

**Props:** `value`, `defaultValue`, `defaultMonth`, `range`, `numberOfMonths`, `firstDayOfWeek`, `disabledMatcher`, `yearRange`, `previousAccessibilityLabel`, `nextAccessibilityLabel`, `headerClass`, `headerStyle`, `bodyClass`, `bodyStyle`, `monthClass`, `monthStyle`, `rowClass`, `rowStyle`, `itemClass`, `itemStyle`

**Render callbacks:** `renderItem`

**Events:** `change`, `changeStart`

## Checkbox

`nsh-base`

**Props:** `checked`, `indeterminate`, `disabled`, `checkedStyle`, `indeterminateStyle`, `accessibilityLabel`, `accessibilityHint`, `invalid`, `accessibilityDescribedBy`, `role`, `hitSlop`, `indicatorClass`, `indicatorStyle`

**Children:** `children`

**Slots:** `indicator`

**Events:** `change`

## ColorArea

`nsh-base`

**Props:** `disabled`, `accessibilityLabel`, `panelClass`, `panelStyle`, `thumbClass`, `thumbStyle`, `fillThumb`

## ColorEyeDropper

`nsh-base`

**Props:** `disabled`, `accessibilityLabel`

**Children:** `children`

**Events:** `pick`

## ColorField

`nsh-base`

**Props:** `channel`, `colorSpace`, `format`, `disabled`, `placeholder`, `accessibilityLabel`, `accessibilityDescribedBy`

## ColorPicker

`nsh-base`

**Props:** `value`, `defaultValue`, `format`, `disabled`

**Children:** `children`

**Events:** `change`, `changeEnd`

## ColorSlider

`nsh-base`

**Props:** `colorSpace`, `channel`, `axis`, `disabled`, `accessibilityLabel`, `trackClass`, `trackStyle`, `thumbClass`, `thumbStyle`, `fillThumb`, `checkerboardColor`, `checkerboardSize`

## ColorSwatch

`nsh-base`

**Props:** `color`, `disabled`, `selectedStyle`, `accessibilityLabel`, `checkerboardColor`, `checkerboardSize`

**Children:** `children`

**Events:** `press`

## Combobox

`nsh-base`

**Props:** `items`, `multiple`, `value`, `defaultValue`, `open`, `defaultOpen`, `placeholder`, `query`, `defaultQuery`, `filterable`, `loading`, `cleanable`, `disabled`, `accessibilityLabel`, `accessibilityDescribedBy`, `presentation`, `placement`, `align`, `offset`, `margin`, `popupClass`, `popupStyle`, `popupMacos`, `popupWindows`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `listClass`, `listStyle`, `itemClass`, `itemStyle`, `groupClass`, `groupStyle`, `inputClass`, `inputStyle`, `inputTestID`, `autoFocus`, `footerClass`, `footerStyle`, `clearButtonClass`, `clearButtonStyle`, `clearButtonAccessibilityLabel`

**Slots:** `clearButton`, `triggerButton`, `prefix`, `suffix`, `header`, `empty`, `footer`

**Render callbacks:** `renderItem`, `renderGroup`

**Events:** `change`, `confirm`, `queryChange`, `openChange`, `open`, `close`, `cancel`, `position`

**Methods:** `focus()`

## DatePicker

`nsh-base`

**Props:** `value`, `defaultValue`, `range`, `open`, `defaultOpen`, `disabled`, `accessibilityLabel`, `accessibilityDescribedBy`, `dateFormat`, `timePrecision`, `hourCycle`, `defaultTime`, `defaultMonth`, `cleanable`, `presets`, `numberOfMonths`, `firstDayOfWeek`, `disabledMatcher`, `yearRange`, `presentation`, `placement`, `align`, `offset`, `margin`, `popupClass`, `popupStyle`, `popupMacos`, `popupWindows`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `contentClass`, `contentStyle`, `presetsClass`, `presetsStyle`, `presetClass`, `presetStyle`, `presetDescriptionClass`, `presetDescriptionStyle`, `calendarClass`, `calendarStyle`, `previousAccessibilityLabel`, `nextAccessibilityLabel`, `headerClass`, `headerStyle`, `bodyClass`, `bodyStyle`, `monthClass`, `monthStyle`, `rowClass`, `rowStyle`, `itemClass`, `itemStyle`, `timeClass`, `timeStyle`, `timeFieldClass`, `timeFieldStyle`, `timeAccessibilityLabel`, `segmentClass`, `segmentStyle`, `separatorClass`, `separatorStyle`, `clearButtonClass`, `clearButtonStyle`, `clearButtonAccessibilityLabel`

**Slots:** `timeLabel`, `clearButton`, `trigger`, `header`, `footer`

**Render callbacks:** `renderItem`, `renderSegment`

**Events:** `change`, `changeStart`, `openChange`, `open`, `close`, `cancel`

## EmojiPicker

`nsh-base`

**Props:** `query`, `defaultQuery`, `skinTone`, `columns`, `groups`, `recent`, `groupLabels`, `annotations`, `emojiVersion`, `searchable`, `placeholder`, `autoFocus`, `accessibilityLabel`, `searchAccessibilityLabel`, `searchBarClass`, `searchBarStyle`, `searchClass`, `searchStyle`, `listClass`, `listStyle`, `rowClass`, `rowStyle`, `itemClass`, `itemStyle`, `groupClass`, `groupStyle`

**Slots:** `header`, `footer`, `empty`, `loading`, `searchPrefix`, `searchSuffix`

**Render callbacks:** `renderItem`, `renderGroup`

**Events:** `select`, `highlightChange`, `queryChange`, `groupChange`, `cancel`

**Methods:** `focus()`, `highlight(emoji)`, `scrollToGroup(group, animated?)`, `entry(emoji)`, `matchedCount()`

## Input

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `allowFontScaling`, `animations`, `autoCapitalize`, `autoComplete`, `autoCorrect`, `autoFill`, `autoFocus`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `caret`, `caretColor`, `checkedStyle`, `claimTouches`, `class`, `classList`, `copyText`, `defaultValue`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `inputAccessoryViewID`, `keepTouches`, `keyboardAppearance`, `keyboardType`, `masked`, `maxFontSizeMultiplier`, `maxLength`, `multiline`, `nativeID`, `pan`, `panActivation`, `pasteBehavior`, `pasteMaxSize`, `pinch`, `placeholder`, `placeholderColor`, `pressedStyle`, `readonly`, `returnKeyType`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `scrollbar`, `selectTextOnFocus`, `selectedRange`, `selectedStyle`, `selectionColor`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `spellCheck`, `style`, `submitBehavior`, `testID`, `textContentType`, `tooltip`, `value`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `caretMove`, `change`, `compositionChange`, `contentSizeChange`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyPress`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `paste`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `selectionChange`, `submit`, `textDrop`, `touch`, `wheel`

## InputAccessoryView

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `nativeID`, `nativeId`, `native_id`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `style`, `testID`, `tooltip`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

## NumberInput

`nsh-base`

**Props:** `value`, `defaultValue`, `min`, `max`, `step`, `disabled`, `readonly`, `placeholder`, `accessibilityLabel`, `accessibilityDescribedBy`, `controlsRight`, `inputClass`, `inputStyle`, `decrementButtonClass`, `decrementButtonStyle`, `incrementButtonClass`, `incrementButtonStyle`, `controlsClass`, `controlsStyle`

**Slots:** `decrementButton`, `incrementButton`, `prefix`, `suffix`

**Events:** `change`, `submit`, `focus`, `blur`

**Methods:** `focus()`

## OtpInput

`nsh-base`

**Props:** `length (required)`, `validationType`, `value`, `defaultValue`, `masked`, `disabled`, `groups`, `accessibilityLabel`, `accessibilityDescribedBy`, `cellClass`, `cellStyle`, `groupClass`, `groupStyle`, `caretClass`, `caretStyle`

**Events:** `change`, `complete`, `focus`, `blur`

**Methods:** `focus()`

## PhotosPicker

`nsh-extra`

**Props:** `selectionLimit`, `filter`

**Events:** `change`

**Methods:** `deselect(id)`

## Progress

`nsh-base`

**Props:** `value`, `indeterminate`, `accessibilityLabel`, `trackClass`, `trackStyle`, `indicatorClass`, `indicatorStyle`

**Children:** `children`

## Radio

`nsh-base`

**Props:** `checked`, `disabled`, `checkedStyle`, `accessibilityLabel`, `invalid`, `hitSlop`

**Children:** `children`

**Events:** `change`

## RadioGroup

`nsh-base`

**Props:** `axis`, `accessibilityLabel`, `accessibilityDescribedBy`, `invalid`

**Children:** `children`

## Select

`nsh-base`

**Props:** `items`, `value`, `defaultValue`, `open`, `defaultOpen`, `placeholder`, `searchable`, `searchPlaceholder`, `searchAccessibilityLabel`, `searchTestID`, `query`, `defaultQuery`, `cleanable`, `disabled`, `accessibilityLabel`, `accessibilityDescribedBy`, `presentation`, `placement`, `align`, `offset`, `margin`, `cover`, `popupClass`, `popupStyle`, `popupMacos`, `popupWindows`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `listClass`, `listStyle`, `itemClass`, `itemStyle`, `groupClass`, `groupStyle`, `searchClass`, `searchStyle`, `clearButtonClass`, `clearButtonStyle`, `clearButtonAccessibilityLabel`

**Slots:** `clearButton`, `trigger`, `header`, `empty`

**Render callbacks:** `renderItem`, `renderGroup`

**Events:** `change`, `queryChange`, `openChange`, `open`, `close`, `cancel`, `position`

## Slider

`nsh-base`

**Props:** `value`, `defaultValue`, `min`, `max`, `step`, `scale`, `axis`, `disabled`, `accessibilityLabel`, `startAccessibilityLabel`, `accessibilityDescribedBy`, `trackClass`, `trackStyle`, `indicatorClass`, `indicatorStyle`, `rangeClass`, `rangeStyle`, `thumbClass`, `thumbStyle`

**Children:** `children`

**Render callbacks:** `renderThumb`

**Events:** `change`, `changeEnd`

**Methods:** `focus(thumb?)`

## Switch

`nsh-base`

**Props:** `checked`, `disabled`, `checkedStyle`, `accessibilityLabel`, `accessibilityHint`, `invalid`, `accessibilityDescribedBy`, `hitSlop`, `trackClass`, `trackStyle`, `thumbClass`, `thumbStyle`

**Children:** `children`

**Slots:** `thumb`

**Events:** `change`

## TimeField

`nsh-base`

**Props:** `value`, `defaultValue`, `min`, `max`, `precision`, `hourCycle`, `disabled`, `accessibilityLabel`, `accessibilityDescribedBy`, `segmentClass`, `segmentStyle`, `separatorClass`, `separatorStyle`

**Render callbacks:** `renderSegment`

**Events:** `change`

## Toggle

`nsh-base`

**Props:** `pressed`, `disabled`, `pressedStyle`, `accessibilityLabel`, `hitSlop`

**Children:** `children`

**Events:** `change`, `pressDown`, `pressUp`

## ToggleGroup

`nsh-base`

**Props:** `axis`, `disabled`

**Children:** `children`
