---
editLink: false
---

# Text & data

[All components](./components) · Linux SDK 1.0.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

Properties are optional unless marked required. Pass event names as keys in `handlers`.

## Avatar

`nsh-base`

**Props:** `src`, `name`, `accessibilityLabel`, `fallbackDelay`, `imageClass`, `imageStyle`, `fallbackClass`, `fallbackStyle`

**Children:** `children`

**Slots:** `fallback`

**Events:** `statusChange`

## AvatarGroup

`nsh-base`

**Props:** `limit`, `total`, `accessibilityLabel`, `overflowClass`, `overflowStyle`, `overflowAccessibilityLabel`

**Children:** `children`

**Slots:** `overflow`

## DataTable

`nsh-base`

**Props:** `columns`, `data`, `rowCount`, `dataStart`, `rowClasses`, `cellClasses`, `rowHeight`, `headerHeight`, `groups`, `sort`, `rowSelectable`, `columnSelectable`, `cellSelectable`, `cellRangeSelectable`, `selectOnModifierPress`, `selection`, `loopSelection`, `rowHeader`, `accessibilityLabel`, `stripe`, `resizableColumns`, `movableColumns`, `loading`, `hasMore`, `loadMoreThreshold`, `fontFamily`, `fontSize`, `scrollbar`, `verticalScrollbar`, `horizontalScrollbar`, `bounces`, `classes`, `styles`

**Slots:** `empty`, `loadingView`

**Render callbacks:** `renderCell`, `renderHeaderCell`

**Events:** `selectionChange`, `rowPress`, `columnPress`, `doublePress`, `rowActivate`, `contextMenu`, `sortChange`, `columnResize`, `columnMove`, `visibleRowsChange`, `visibleColumnsChange`, `loadMore`, `scroll`

**Methods:** `scrollOffset()`, `scrollToOffset(offset, animated?)`, `scrollToRow(row, animated?)`, `scrollToColumn(key, animated?)`, `selection()`, `select(selection?)`, `visibleRows()`, `visibleColumns()`, `columnWidths()`, `setColumnWidth(key, width)`, `fitColumn(key)`, `dump(start?, end?)`, `copy()`, `focus()`, `menuTarget()`, `clearMenuTarget()`, `blur()`

## DiffView

`nsh-base`

**Props:** `oldValue`, `newValue`, `patch`, `language`, `ignoreWhitespace`, `layout`, `inline`, `indicators`, `contextLines`, `expandAll`, `lineNumbers`, `background`, `fontFamily`, `fontSize`, `lineHeight`, `classes`, `styles`, `softWrap`, `contentInset`, `selectLineOnPress`, `annotations`, `decorations`, `highlighting`

**Render callbacks:** `renderSeparator`, `renderHunkActions`, `renderAnnotation`, `renderAddAnnotation`, `renderFileHeader`

**Events:** `change`, `lineNumberPress`, `statsChange`, `lineSelectionChange`, `fileToggle`, `scroll`, `hunkBoundsChange`, `visibleRangeChange`

**Methods:** `hunks()`, `stats()`, `goToHunk(index)`, `revealLine(side, line, options?)`, `revertHunk(index)`, `acceptHunk(index)`, `expand(gap, direction?, lines?)`, `expandAll()`, `collapseAll()`, `lineInfo(side, line)`, `selectedLines()`, `setSelectedLines(range?)`, `selectedText()`, `nextHunk()`, `previousHunk()`, `currentHunk()`, `files()`, `scrollToFile(path)`, `collapseFile(path)`, `expandFile(path)`, `toggleFile(path)`, `hunkBounds()`, `visibleRange()`, `scrollOffset()`, `setScrollOffset(offset)`

## Editor

`nsh-base`

**Props:** `value`, `defaultValue`, `language`, `placeholder`, `readOnly`, `autoFocus`, `lineNumbers`, `softWrap`, `tabSize`, `hardTabs`, `folding`, `autoClose`, `autoIndent`, `activeLine`, `indentGuides`, `scrollBeyondLastLine`, `scrollbarInset`, `fontFamily`, `fontSize`, `lineHeight`, `search`, `diagnostics`, `decorations`, `blocks`, `gutterDecorationsWidth`, `classes`, `styles`, `accessibilityLabel`, `showWhitespaces`, `rulers`, `minRows`, `maxRows`, `cursorSurroundingLines`, `foldRanges`, `highlighting`, `completion`, `completionTriggerCharacters`, `inlineCompletionDelay`, `pasteBehavior`

**Render callbacks:** `renderBlock`

**Events:** `change`, `selectionChange`, `focus`, `blur`, `searchChange`, `lineNumberPress`, `contextMenu`, `hover`, `hoverEnd`, `textPress`, `findWithSelection`, `foldChange`, `completionRequest`, `completionAccept`, `inlineCompletionRequest`, `definitionRequest`, `codeActionRequest`, `scroll`, `paste`

**Methods:** `focus()`, `blur()`, `value()`, `setValue(value)`, `edit(edits)`, `insert(text)`, `selections()`, `setSelections(selections)`, `run(command)`, `replace(text)`, `replaceAll(text)`, `fold(line)`, `unfold(line)`, `scrollToLine(line)`, `revealLineAtTop(line)`, `canUndo()`, `canRedo()`, `caretBounds()`, `rangeBounds(range)`, `offsetAt(point)`, `scrollOffset()`, `setScrollOffset(offset)`, `visibleRange()`, `selectedText()`, `offsetToPosition(offset)`, `positionToOffset(position)`, `revealPosition(position, center)`, `goToLine(line)`, `foldRecursive(line)`, `unfoldRecursive(line)`, `foldLevel(level)`, `foldRange(range)`, `folds()`, `setFolds(folds)`, `showCompletions()`, `presentCompletions(id, items, incomplete?)`, `hideCompletions()`, `presentInlineCompletion(id, text)`, `hideInlineCompletion()`, `presentDefinitionLink(id, range)`, `hideDefinitionLink()`

## Pagination

`nsh-base`

**Props:** `page (required)`, `totalPages (required)`, `visiblePages`, `compact`, `disabled`, `accessibilityLabel`, `previousAccessibilityLabel`, `nextAccessibilityLabel`, `itemClass`, `itemStyle`

**Children:** `children`

**Render callbacks:** `renderItem`

**Events:** `change`

## RichEditor

`nsh-base`

**Props:** `editor`, `schema`, `content`, `plugins`, `editable`, `pasteMaxSize`, `scrollMargin`, `placeholder`, `placeholders`, `showOnlyWhenEditable`, `showOnlyCurrent`, `includeChildren`, `focusMode`, `autoFocus`, `classes`, `styles`, `accessibilityLabel`, `inputAccessoryViewID`, `autoCorrect`, `autoCapitalize`, `bubbleMenuPlacement`, `bubbleMenuOffset`

**Slots:** `bubbleMenu`, `contentLayer`

**Events:** `contentSizeChange`, `scroll`, `tableScroll`, `change`, `selectionChange`, `pasteFiles`, `focus`, `blur`, `compositionChange`, `readonlyInput`, `tableMenu`

**Methods:** `focus()`, `blur()`, `docJson()`, `stateJson()`, `selection()`, `scrollOffset()`, `setScrollOffset(offset)`, `scrollToPosition(pos, options?)`, `setDocJson(doc)`, `insertText(text)`, `setSelection(anchor, head)`

## Table

`nsh-base`

**Props:** `accessibilityLabel`

**Children:** `children`

## TableBody

`nsh-base`

**Children:** `children`

## TableCaption

`nsh-base`

**Children:** `children`

## TableCell

`nsh-base`

**Children:** `children`

## TableFooter

`nsh-base`

**Children:** `children`

## TableHead

`nsh-base`

**Children:** `children`

## TableHeader

`nsh-base`

**Children:** `children`

## TableRow

`nsh-base`

**Children:** `children`

## Terminal

`nsh-base`

**Props:** `scrollback`, `fontFamily`, `fontSize`, `lineHeight`, `accessibilityLabel`, `cursorBlink`, `cursorClass`, `cursorStyle`, `sendComposing`, `readOnly`, `palette`

**Events:** `data`, `resize`, `titleChange`, `bell`

**Methods:** `write(data)`, `reset()`, `text()`, `focus()`, `clearInput()`

## Text

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `adjustsFontSizeToFit`, `allowFontScaling`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `maxFontSizeMultiplier`, `minimumFontScale`, `nativeID`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `style`, `testID`, `text`, `tooltip`, `value`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `textLayout`, `touch`, `wheel`

## TextView

`nsh-base`

**Props:** `markdown`, `html`, `document`, `options`, `extensions`, `classes`, `styles`, `selectable`, `searchMatches`, `currentSearchMatch`, `links`, `contextMenu`, `codeBlockScrollbar`, `codeBlockLanguageLabel`, `tableScrollbar`, `codeBlockActions`

**Slots:** `streamingCaret`

**Render callbacks:** `renderCustom`, `renderCodeBlock`, `renderCodeBlockAction`, `renderTableActions`, `renderMath`, `renderImage`

**Events:** `linkPress`, `imagePress`, `taskPress`, `codeBlockAction`, `selectionChange`, `contextMenuSelect`

**Methods:** `selectedText(options?)`, `revealRange(range)`

## Tree

`nsh-base`

**Props:** `items`, `expanded`, `defaultExpanded`, `selected`, `defaultSelected`, `disabled`, `reveal`, `accessibilityLabel`, `listClass`, `listStyle`, `itemClass`, `itemStyle`

**Slots:** `header`, `empty`

**Render callbacks:** `renderItem`

**Events:** `expandedChange`, `selectedChange`, `expand`, `collapse`, `action`, `itemPress`

**Methods:** `focus()`, `revealItem(id)`
