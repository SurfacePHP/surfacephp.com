---
editLink: false
---

# Inputs & controls

[All components](./components) · Linux SDK 0.4.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

Properties are optional unless marked required. Pass event names as keys in `handlers`.

## Button

`nsh-base`

**Props:** `disabled`, `selected`, `selectedStyle`, `busy`, `expanded`, `hasPopup`, `accessibilityLabel`, `accessibilityHint`, `role`, `hitSlop`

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

**Props:** `items`, `multiple`, `value`, `defaultValue`, `open`, `defaultOpen`, `placeholder`, `query`, `defaultQuery`, `cleanable`, `disabled`, `accessibilityLabel`, `accessibilityDescribedBy`, `placement`, `align`, `offset`, `margin`, `popupClass`, `popupStyle`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `listClass`, `listStyle`, `itemClass`, `itemStyle`, `groupClass`, `groupStyle`, `inputClass`, `inputStyle`, `inputTestID`, `footerClass`, `footerStyle`, `clearButtonClass`, `clearButtonStyle`, `clearButtonAccessibilityLabel`

**Slots:** `clearButton`, `triggerButton`, `prefix`, `suffix`, `empty`, `footer`

**Render callbacks:** `renderItem`, `renderGroup`

**Events:** `change`, `confirm`, `queryChange`, `openChange`, `open`, `close`, `cancel`

## DatePicker

`nsh-base`

**Props:** `value`, `defaultValue`, `range`, `open`, `defaultOpen`, `disabled`, `accessibilityLabel`, `accessibilityDescribedBy`, `dateFormat`, `timePrecision`, `hourCycle`, `defaultTime`, `defaultMonth`, `cleanable`, `presets`, `numberOfMonths`, `firstDayOfWeek`, `disabledMatcher`, `yearRange`, `placement`, `align`, `offset`, `margin`, `popupClass`, `popupStyle`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `contentClass`, `contentStyle`, `presetsClass`, `presetsStyle`, `presetClass`, `presetStyle`, `presetDescriptionClass`, `presetDescriptionStyle`, `calendarClass`, `calendarStyle`, `previousAccessibilityLabel`, `nextAccessibilityLabel`, `headerClass`, `headerStyle`, `bodyClass`, `bodyStyle`, `monthClass`, `monthStyle`, `rowClass`, `rowStyle`, `itemClass`, `itemStyle`, `timeClass`, `timeStyle`, `timeFieldClass`, `timeFieldStyle`, `timeAccessibilityLabel`, `segmentClass`, `segmentStyle`, `separatorClass`, `separatorStyle`, `clearButtonClass`, `clearButtonStyle`, `clearButtonAccessibilityLabel`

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

**Props:** `value`, `placeholder`, `masked`, `multiline`, `readonly`, `autoFocus`, `selectTextOnFocus`, `caret`, `autoCapitalize`, `autoCorrect`, `autoFill`, `keyboardType`, `returnKeyType`, `submitBehavior`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `change`, `submit`, `press`, `pressDown`, `pressUp`, `focus`, `blur`

## InputAccessoryView

`core-primitive`

**Props:** `nativeId`, `native_id`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `press`, `pressDown`, `pressUp`, `focus`, `blur`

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

**Props:** `checked`, `disabled`, `checkedStyle`, `accessibilityLabel`, `hitSlop`

**Children:** `children`

**Events:** `change`

## RadioGroup

`nsh-base`

**Props:** `axis`, `accessibilityLabel`, `accessibilityDescribedBy`

**Children:** `children`

## Select

`nsh-base`

**Props:** `items`, `value`, `defaultValue`, `open`, `defaultOpen`, `placeholder`, `searchable`, `searchPlaceholder`, `searchAccessibilityLabel`, `searchTestID`, `query`, `defaultQuery`, `cleanable`, `disabled`, `accessibilityLabel`, `accessibilityDescribedBy`, `placement`, `align`, `offset`, `margin`, `cover`, `popupClass`, `popupStyle`, `popupStartingClass`, `popupStartingStyle`, `popupEndingClass`, `popupEndingStyle`, `backdropClass`, `backdropStyle`, `listClass`, `listStyle`, `itemClass`, `itemStyle`, `groupClass`, `groupStyle`, `searchClass`, `searchStyle`, `clearButtonClass`, `clearButtonStyle`, `clearButtonAccessibilityLabel`

**Slots:** `clearButton`, `trigger`, `empty`

**Render callbacks:** `renderItem`, `renderGroup`

**Events:** `change`, `queryChange`, `openChange`, `open`, `close`, `cancel`

## Slider

`nsh-base`

**Props:** `value`, `defaultValue`, `min`, `max`, `step`, `scale`, `axis`, `disabled`, `accessibilityLabel`, `startAccessibilityLabel`, `accessibilityDescribedBy`, `trackClass`, `trackStyle`, `indicatorClass`, `indicatorStyle`, `rangeClass`, `rangeStyle`, `thumbClass`, `thumbStyle`

**Children:** `children`

**Render callbacks:** `renderThumb`

**Events:** `change`, `changeEnd`

## Switch

`nsh-base`

**Props:** `checked`, `disabled`, `checkedStyle`, `accessibilityLabel`, `accessibilityHint`, `accessibilityDescribedBy`, `hitSlop`, `trackClass`, `trackStyle`, `thumbClass`, `thumbStyle`

**Children:** `children`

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
