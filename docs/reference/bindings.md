---
editLink: false
---

# Modules & classes

Linux SDK 1.0.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

Use `Nsh::module()` for module calls and `NshClass` for native handles.
See [calling native code](/wiki/Native-API#nsh-components) for examples.
A trailing `?` marks an optional argument. Getters appear without parentheses.

## Modules

### AlertDialog

`nsh/base`

- `show(options)` - async

### DiffView

`nsh/base`

- `stats(oldText, newText, options?)` - sync

### RichEditorApi

`nsh/base`

- `defineSchema(spec)` - sync
- `starterSchema()` - sync
- `createRichEditor(options?)` - sync
- `toggleMark(name, attrs?, options?)` - sync
- `setMark(name, attrs?)` - sync
- `unsetMark(name, options?)` - sync
- `setBlockType(name, attrs?)` - sync
- `wrapIn(name, attrs?)` - sync
- `wrapInList(name, attrs?)` - sync
- `liftListItem(name)` - sync
- `sinkListItem(name)` - sync
- `splitListItem(name, attrs?)` - sync
- `lift()` - sync
- `undo()` - sync
- `redo()` - sync
- `selectAll()` - sync
- `insertText(text)` - sync
- `insertContent(content, format?)` - sync
- `setNodeAttribute(pos, attr, value)` - sync
- `setTextSelection(anchor, head?)` - sync
- `setNodeSelection(pos)` - sync
- `command(name, args?)` - sync
- `setNode(name, attrs?)` - sync
- `toggleNode(name, toggleName, attrs?)` - sync
- `toggleWrap(name, attrs?)` - sync
- `toggleList(listName, itemName, keepMarks?, attrs?)` - sync
- `clearNodes()` - sync
- `unsetAllMarks()` - sync
- `extendMarkRange(name, attrs?)` - sync
- `updateAttributes(name, attrs)` - sync
- `resetAttributes(name, attrs)` - sync
- `deleteNode(name)` - sync
- `deleteCurrentNode()` - sync
- `deleteRange(range)` - sync
- `insertContentAt(position, content, options?)` - sync
- `cut(range, targetPos)` - sync
- `setMeta(key, value)` - sync
- `scrollIntoView()` - sync
- `joinItemBackward()` - sync
- `joinItemForward()` - sync
- `focus(position?)` - sync
- `chain(commands)` - sync
- `first(commands)` - sync
- `history(options?)` - sync
- `keymap(bindings)` - sync
- `baseKeymap()` - sync
- `starterKeymap()` - sync
- `inputRules(rules)` - sync
- `markdown(options?)` - sync
- `starterKit()` - sync
- `textRule(pattern, replacement)` - sync
- `markRule(pattern, name, attrs?)` - sync
- `wrappingRule(pattern, name, attrs?)` - sync
- `textblockRule(pattern, name, attrs?)` - sync
- `typographyRules()` - sync
- `markdownRules()` - sync
- `link(options?)` - sync
- `characterCount(options?)` - sync
- `suggestion(options?)` - sync
- `search(options?)` - sync
- `setSearchState(query, range?)` - sync
- `findNext()` - sync
- `findNextNoWrap()` - sync
- `findPrev()` - sync
- `findPrevNoWrap()` - sync
- `replaceNext()` - sync
- `replaceNextNoWrap()` - sync
- `replaceCurrent()` - sync
- `replaceAll()` - sync
- `withMention(schema, options?)` - sync
- `setLink(attrs)` - sync
- `toggleLink(attrs?)` - sync
- `unsetLink()` - sync
- `setCharacterLimit(limit?)` - sync
- `replaceSuggestion(content, key?)` - sync
- `exitSuggestion(key?)` - sync
- `setSuggestionOpen(open, key?)` - sync
- `insertMention(range, id, label?, name?)` - sync

### RichExtensionApi

`nsh/base`

- `defineExtension(config)` - sync
- `richExtension(name, options?)` - sync

### RichTableApi

`nsh/base`

- `insertTable(options?)` - sync
- `addColumnBefore()` - sync
- `addColumnAfter()` - sync
- `deleteColumn()` - sync
- `addRowBefore()` - sync
- `addRowAfter()` - sync
- `deleteRow()` - sync
- `deleteTable()` - sync
- `mergeCells()` - sync
- `splitCell()` - sync
- `mergeOrSplit()` - sync
- `toggleHeaderColumn()` - sync
- `toggleHeaderRow()` - sync
- `toggleHeaderCell()` - sync
- `setCellAttribute(name, value)` - sync
- `goToNextCell()` - sync
- `goToPreviousCell()` - sync
- `fixTables()` - sync
- `setCellSelection(options)` - sync
- `moveTableRow(options)` - sync
- `moveTableColumn(options)` - sync
- `setColumnWidth(options)` - sync
- `setRowHeight(options)` - sync

### Scrollbar

`nsh/base`

- `setTheme(theme?)` - op

### TextView

`nsh/base`

- `parse(markdown, options?, extensions?)` - sync
- `parseHtml(html, extensions?)` - sync
- `plainText(document)` - sync

### Camera

`nsh-extra`

- `takePhoto(options?)` - async
- `available()` - async

### Location

`nsh-extra`

- `available()` - async
- `authorization()` - async
- `requestAuthorization()` - async
- `current(options?)` - async
- `watch(listener, onError?, options?)` - sync

### Photos

`nsh-extra`

- `access()` - sync
- `requestAccess()` - async
- `recent(options?)` - async
- `thumbnail(id, options?)` - async
- `load(id, options?)` - async
- `presentLimitedPicker()` - async
- `pickerViewAvailable()` - sync
- `loadPicked(id, options?)` - async
- `pickVideo()` - async
- `on(event, listener)` - sync

### Push

`nsh-extra`

- `available()` - async
- `register()` - async
- `token()` - sync
- `foregroundPresentation(thread?)` - sync
- `setForegroundPresentation(presentation?, thread?)` - sync
- `closeThread(threadId)` - async
- `on(event, listener)` - sync

### Share

`nsh-extra`

- `available()` - async
- `show(content)` - async

### Speech

`nsh-extra`

- `available()` - async
- `start(options?)` - sync

### Accessibility

`nsh`

- `announce(message)` - op
- `setAccessibilityFocus(node)` - op

### Clipboard

`nsh`

- `writeText(text)` - async
- `write(item)` - async
- `readText()` - async
- `hasText()` - async
- `writeImage(src)` - async
- `readImage()` - async
- `hasImage()` - async
- `readFiles()` - async

### Device

`nsh`

- `openUrl(url)` - async

### Fonts

`nsh`

- `registerFont(source)` - async

### Fps

`nsh`

- `setFpsEnabled(enabled)` - op
- `setFpsMode(mode)` - op

### Image

`nsh`

- `getSize(src)` - async
- `prefetch(src)` - async

### Keyboard

`nsh`

- `dismiss()` - op

### MediaSession

`nsh`

- `metadata` - getter
- `setMetadata(metadata)` - sync
- `playbackState` - getter
- `setPlaybackState(state)` - sync
- `setActionHandler(action, handler)` - sync

### Notifications

`nsh`

- `permission()` - async
- `requestPermission()` - async
- `show(options)` - async
- `close(id)` - async
- `closeAll()` - async
- `setBadge(count)` - async
- `on(event, listener)` - sync

### Picker

`nsh`

- `pickImages(options?)` - async
- `pickFiles(options?)` - async

### Storage

`nsh`

- `getItem(key)` - async
- `setItem(key, value)` - async
- `removeItem(key)` - async
- `keys()` - async
- `clear()` - async
- `on(event, listener)` - sync

### UrlScheme

`nsh`

- `on(event, listener)` - sync
- `url()` - sync
- `setUrl(url, options?)` - sync

### WebView

`nsh`

- `inputAvailable()` - async
- `evaluateAvailable()` - async
- `available()` - async

### host

`nsh`

- `call(name, args?, options?)` - async
- `post(name, args?)` - sync

### Application

`nsh/desktop`

- `launch()` - sync
- `quit()` - op
- `setQuitMode(quitMode)` - op
- `setQuitRequestOptions(options)` - op
- `cancelQuitRequest()` - op
- `restart()` - op
- `launchAtLogin()` - async
- `setLaunchAtLogin(enabled)` - async
- `on(event, listener)` - sync

### DesktopFiles

`nsh/desktop`

- `openPath(path)` - async
- `revealPath(path)` - async
- `moveToTrash(path)` - async

### FileDialog

`nsh/desktop`

- `openFile(options?)` - async
- `openFiles(options?)` - async
- `openFolder(options?)` - async
- `openFolders(options?)` - async
- `saveFile(options?)` - async

### AppSettings

`nsh/mobile`

- `available()` - async
- `open()` - async

### BackHandler

`nsh/mobile`

- `exitApp()` - op

### Haptics

`nsh/mobile`

- `selection()` - op
- `impact(style?)` - op
- `notification(kind?)` - op

### Os

`os`

**Constants:** `EOL`

- `platform()` - sync
- `arch()` - sync
- `homedir()` - sync

### Net

`net`

- `connect(options)` - async

### Process

`process`

**Constants:** `platform`, `arch`

- `run(command, args?, options?)` - async
- `spawn(command, args?, options?)` - sync
- `exit(code?)` - sync
- `env` - getter
- `dataDir` - getter
- `cacheDir` - getter
- `logFile` - getter

### WebSocket

`websocket`

- `connect(url, options?)` - async

### Updater

`nsh/updater`

- `checkForUpdate(options?)` - async
- `downloadUpdate(onProgress?, options?)` - async
- `installAndRestart()` - async
- `installOnQuit()` - async
- `promptForUpdate(options?)` - async
- `checkForPackage(options?)` - async
- `downloadPackage(onProgress?)` - async
- `restartToPackage()` - async
- `runningPackage()` - sync
- `checkForExtension(id, options?)` - async
- `downloadExtension(available, onProgress?)` - async
- `installedExtensions()` - sync
- `shellInfo()` - sync

### Fs

`fs/promises`

- `readFile(path, encoding?)` - async
- `writeFile(path, data)` - async
- `readdir(path, options?)` - async
- `exists(path)` - async
- `unlink(path)` - async
- `rmdir(path)` - async
- `mkdir(path, options?)` - async
- `stat(path)` - async
- `lstat(path)` - async
- `rename(from, to)` - async
- `readlink(path)` - async

## Classes

### Blockquote

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Bold

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### BulletList

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Code

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### CodeBlock

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### CodeBlockHighlight

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Details

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Document

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### HardBreak

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Heading

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Highlight

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### History

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### HorizontalRule

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Italic

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### ListItem

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### ListKeymap

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### OrderedList

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Paragraph

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### RichDecorationViewProps

`nsh/base`

- `editor` - getter
- `getPos()` - method

### RichEditorPlugin

`nsh/base`

- `new(key)` - constructor
- `key` - getter
- `filterTransaction(hook)` - method
- `appendTransaction(hook)` - method
- `transformPasted(hook)` - method
- `handlePaste(hook)` - method
- `captureKeys(keys, handler)` - method
- `capturing` - getter
- `capturing(capturing)` - setter

### RichEditorSession

`nsh/base`

- `state` - getter
- `doc` - getter
- `selection` - getter
- `revision` - getter
- `isEmpty` - getter
- `undoDepth` - getter
- `redoDepth` - getter
- `composing` - getter
- `run(command)` - method
- `can(command)` - method
- `isActive(name?, attrs?)` - method
- `getAttributes(name)` - method
- `getMarkRange(pos, name, attrs?)` - method
- `findParentNode(name, pos?)` - method
- `nodeAt(pos)` - method
- `resolve(pos)` - method
- `coordsAtPos(pos, side?)` - method
- `posAtCoords(coords)` - method
- `pageCoordsAtPos(pos)` - method
- `nodeRect(pos)` - method
- `pageNodeRect(pos)` - method
- `posAtPageCoords(page)` - method
- `selectionRect()` - method
- `dragBlock(pos, page)` - method
- `dragTo(page)` - method
- `endDrag()` - method
- `isFocused` - getter
- `isEditable` - getter
- `setEditable(editable)` - method
- `on(event, listener)` - method
- `dispatch(tr)` - method
- `applyTransaction(tr)` - method
- `dispatchTransaction(handler)` - setter
- `setContent(content, format?)` - method
- `insertContent(content, format?)` - method
- `pasteHTML(html)` - method
- `pasteText(text)` - method
- `getJSON()` - method
- `getHTML()` - method
- `getMarkdown()` - method
- `getText()` - method
- `textBetween(from?, to?, blockSeparator?)` - method
- `setDecorations(key, decorations)` - method
- `focus()` - method
- `blur()` - method
- `suggestion(key?)` - method
- `characters(mode?)` - method
- `words()` - method
- `characterLimit` - getter
- `getSearchState()` - method
- `getMatchHighlights()` - method

### RichExtension

`nsh/base`

- `name` - getter
- `priority` - getter
- `type` - getter
- `options` - getter
- `configure(options?)` - method
- `extend(config)` - method

### RichImage

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### RichLink

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### RichNodeViewProps

`nsh/base`

- `node` - getter
- `selected` - getter
- `editor` - getter
- `extension` - getter
- `getPos()` - method
- `updateAttributes(attrs)` - method
- `deleteNode()` - method

### RichSchema

`nsh/base`

- `nodes` - getter
- `marks` - getter
- `topNode` - getter
- `parse(content, format?)` - method
- `parseMarkdown(markdown)` - method
- `serialize(doc, format?)` - method
- `check(doc)` - method

### RichTable

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### RichTableCell

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### RichTableHeader

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### RichTableRow

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### RichTextStyle

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### StarterKit

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Strike

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Subscript

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Superscript

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### TableKit

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### TaskItem

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### TaskList

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### TextAlign

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### ToastManager

`nsh/base`

- `new(motion?)` - constructor
- `push(id, value, options?)` - method
- `dismiss(id)` - method
- `dismissAll()` - method
- `advance(paused?)` - method
- `entries()` - method
- `visible(limit)` - method
- `get(id)` - method
- `len()` - method
- `isEmpty()` - method

### TrailingNode

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Typography

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### Underline

`nsh/base`

- `configure(options?)` - static
- `extend(config)` - static

### SpeechSession

`nsh-extra`

- `on(event, listener)` - method
- `text` - getter
- `ended` - getter
- `stop()` - method
- `abort()` - method

### AudioPlayer

`nsh`

- `new(src, options?)` - constructor
- `available()` - static, async
- `on(event, listener)` - method
- `play()` - method, async
- `preload()` - method
- `pause()` - method
- `seek(seconds)` - method
- `volume` - getter
- `volume(value)` - setter
- `rate` - getter
- `rate(value)` - setter
- `loop` - getter
- `loop(value)` - setter
- `currentTime` - getter
- `duration` - getter
- `state` - getter

### Sound

`nsh`

- `available()` - static, async
- `load(src)` - static, async
- `play(options?)` - method
- `stop()` - method
- `duration` - getter

### Socket

`net`

- `read(size?)` - method, async
- `write(data)` - method, async
- `close()` - method

### ChildProcess

`process`

- `pid` - getter
- `on(event, handler)` - method
- `write(text)` - method
- `end()` - method
- `kill()` - method

### WebSocketConnection

`websocket`

- `write(data)` - method, async
- `read()` - method, async
- `close(code?, reason?)` - method, async
- `closeCode` - getter
- `closeReason` - getter

### Dirent

`fs/promises`

- `name` - getter
- `isDirectory()` - method

### Stats

`fs/promises`

- `size` - getter
- `mode` - getter
- `mtimeMs` - getter
- `atimeMs` - getter
- `birthtimeMs` - getter
- `mtime` - getter
- `atime` - getter
- `birthtime` - getter
- `isFile()` - method
- `isDirectory()` - method
- `isSymbolicLink()` - method
