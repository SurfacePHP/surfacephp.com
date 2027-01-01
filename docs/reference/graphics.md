---
editLink: false
---

# Graphics & charts

[All components](./components) · Linux SDK 1.0.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

Properties are optional unless marked required. Pass event names as keys in `handlers`.

## Arc

`nsh-base`

**Props:** `startAngle`, `endAngle`, `innerRadius`, `outerRadius`, `cornerRadius`

## Area

`nsh-base`

**Props:** `data`, `x`, `y1`, `y0`, `scale`, `curve`, `backgroundClass`, `backgroundStyle`, `hoverDotClass`, `hoverDotStyle`, `color`

## Bar

`nsh-base`

**Props:** `value`, `base`, `stack`, `scale`, `cornerRadii`, `stagger`, `inactiveOpacity`, `label`, `labelClass`, `labelStyle`, `backgroundClass`, `backgroundStyle`, `color`

## Canvas

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `commands`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `nativeID`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `style`, `testID`, `tooltip`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

## Cell

`nsh-base`

**Props:** `x`, `y`, `value`, `color`, `cornerRadii`, `stagger`, `inactiveOpacity`, `label`, `labelClass`, `labelStyle`, `hoverCellClass`, `hoverCellStyle`

## Dot

`nsh-base`

**Props:** `value`, `r`, `rScale`, `stagger`, `inactiveOpacity`, `color`, `hitRadius`, `scale`, `hoverDotClass`, `hoverDotStyle`

## GpuView

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `contextMenu`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `name`, `nativeID`, `pan`, `panActivation`, `pinch`, `pressedStyle`, `props`, `renderer`, `rendererName`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectable`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `style`, `testID`, `tooltip`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `compositionChange`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `error`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `native`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `selectionChange`, `textDrop`, `textInput`, `touch`, `wheel`

## Grid

`nsh-base`

**Props:** `x`, `y`, `scale`, `ticks`

## Image

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `blurRadius`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `fadeDuration`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `nativeID`, `pan`, `panActivation`, `path`, `pinch`, `placeholder`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `src`, `style`, `testID`, `tooltip`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `error`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `load`, `loadEnd`, `loadStart`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `progress`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

## Line

`nsh-base`

**Props:** `data`, `x`, `y`, `scale`, `curve`, `dot`, `dotClass`, `dotStyle`, `hoverDotClass`, `hoverDotStyle`, `color`

## Pie

`nsh-base`

**Props:** `value`, `startAngle`, `endAngle`, `padAngle`, `innerRadius`, `outerRadius`, `cornerRadius`, `sliceClass`, `sliceStyle`, `hoverLift`, `hoverDim`, `color`, `label`, `labelClass`, `labelStyle`, `labelGap`, `labelLineClass`, `labelLineStyle`

## Plot

`nsh-base`

**Props:** `data (required)`, `x`, `y`, `xScale`, `yScale`, `y2Scale`, `alignTicks`, `interactive`, `motion`, `appearGeneration`, `accessibilityLabel`, `accessibilityValue`, `crossLineClass`, `crossLineStyle`, `dotClass`, `dotStyle`, `tooltipPlacement`, `tooltipOffset`, `colorScale`

**Children:** `children`

**Slots:** `tooltipContent`

**Events:** `hoverChange`

## PlotAppearScope

`nsh-base`

**Props:** `id`

**Children:** `children`

## PlotAxis

`nsh-base`

**Props:** `placement`, `labelPlacement`, `scale`, `ticks`, `tickValues`, `format`, `labelClass`, `labelStyle`, `tickClass`, `tickStyle`, `lineClass`, `lineStyle`

## PlotLabel

`nsh-base`

**Props:** `texts`, `scale`

## RadialGrid

`nsh-base`

**Props:** `rings`, `spokes`, `circular`, `startAngle`, `endAngle`, `innerRadius`, `outerRadius`

## RadialLine

`nsh-base`

**Props:** `radius`, `angle`, `startAngle`, `endAngle`, `innerRadius`, `outerRadius`, `curve`, `closed`, `dot`, `dotClass`, `dotStyle`, `backgroundClass`, `backgroundStyle`, `hoverDotClass`, `hoverDotStyle`

## Rule

`nsh-base`

**Props:** `value`, `base`, `scale`, `stagger`, `inactiveOpacity`, `color`

## Sankey

`nsh-base`

**Props:** `links (required)`, `nodeWidth`, `nodePadding`, `nodeAlign`, `iterations`, `valueScale`, `minLinkWidth`, `nodeCornerRadius`, `nodeClass`, `nodeStyle`, `linkClass`, `linkStyle`, `linkBackgroundClass`, `linkBackgroundStyle`, `hoverDim`, `nodeLabel`, `valueLabel`, `nodeLabelClass`, `nodeLabelStyle`, `valueLabelClass`, `valueLabelStyle`

## ShaderEffect

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `contextMenu`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `maxSampleOffset`, `nativeID`, `pan`, `panActivation`, `paused`, `pinch`, `pressedStyle`, `progress`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectable`, `selectedStyle`, `shader`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `source`, `style`, `testID`, `tooltip`, `uniforms`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `compositionChange`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `ready`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `selectionChange`, `textDrop`, `textInput`, `touch`, `wheel`

## ShaderTransition

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `contextMenu`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `duration`, `element`, `elevation`, `expandedStyle`, `fallback`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `maxSampleOffset`, `nativeID`, `pan`, `panActivation`, `paused`, `pinch`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectable`, `selectedStyle`, `shader`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `source`, `style`, `testID`, `tooltip`, `uniforms`, `value`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `compositionChange`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `selectionChange`, `textDrop`, `textInput`, `touch`, `wheel`

## ShaderView

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `contextMenu`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `frameRate`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `nativeID`, `pan`, `panActivation`, `paused`, `pinch`, `pressedStyle`, `renderScale`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectable`, `selectedStyle`, `shader`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `source`, `style`, `testID`, `tooltip`, `uniforms`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `compositionChange`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `error`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `ready`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `selectionChange`, `textDrop`, `textInput`, `touch`, `wheel`

## Svg

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `backdrop`, `backdropMaterial`, `blurRadius`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `fadeDuration`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `nativeID`, `pan`, `panActivation`, `path`, `pinch`, `placeholder`, `pressedStyle`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `src`, `style`, `testID`, `tooltip`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `error`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `load`, `loadEnd`, `loadStart`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `progress`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`

## Treemap

`nsh-base`

**Props:** `id`, `parent`, `value`, `sort`, `ratio`, `paddingInner`, `paddingOuter`, `paddingTop`, `cornerRadii`, `color`, `colorValue`, `leafClass`, `leafStyle`, `groupClass`, `groupStyle`, `inactiveOpacity`, `label`, `valueLabel`, `labelPlacement`, `labelClass`, `labelStyle`, `valueLabelClass`, `valueLabelStyle`, `groupLabel`, `groupLabelClass`, `groupLabelStyle`, `stagger`, `hoverClass`, `hoverStyle`

## Video

`core-primitive`

**Props:** `accessibilityActions`, `accessibilityActiveDescendant`, `accessibilityControls`, `accessibilityDescribedBy`, `accessibilityDescription`, `accessibilityElementsHidden`, `accessibilityHint`, `accessibilityLabel`, `accessibilityLevel`, `accessibilityLiveRegion`, `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessible`, `activeStyle`, `animations`, `audioSession`, `backdrop`, `backdropMaterial`, `canDrop`, `captureKeys`, `checkedStyle`, `claimTouches`, `class`, `classList`, `controls`, `copyText`, `delayLongPress`, `disabled`, `disabledStyle`, `dragPreview`, `dragValue`, `element`, `elevation`, `expandedStyle`, `focusStyle`, `focusVisibleStyle`, `focusWithinStyle`, `focusable`, `hitSlop`, `hoverStyle`, `importantForAccessibility`, `indeterminateStyle`, `keepTouches`, `muted`, `nativeID`, `pan`, `panActivation`, `paused`, `pinch`, `poster`, `pressedStyle`, `progressInterval`, `progressUpdateInterval`, `rate`, `repeat`, `ripple`, `role`, `rotation`, `scrollEdgeElement`, `selectedStyle`, `sharedBounds`, `sharedElement`, `sharedResize`, `sharedScope`, `sharedTransition`, `src`, `style`, `testID`, `tooltip`, `url`, `volume`, `windowControl`, `windowDrag`, `windowResize`

**Events:** `accessibilityAction`, `auxClick`, `blur`, `buffer`, `contextMenu`, `dragEnter`, `dragLeave`, `dragOver`, `drop`, `end`, `error`, `fileDragEnter`, `fileDragLeave`, `fileDragOver`, `fileDrop`, `focus`, `focusIn`, `focusOut`, `keyDown`, `keyUp`, `layout`, `load`, `loadStart`, `longPress`, `mouseEnter`, `mouseLeave`, `mouseMove`, `mouseUp`, `panEnd`, `panStart`, `pinch`, `pinchEnd`, `pinchStart`, `press`, `pressDown`, `pressUp`, `progress`, `responderEnd`, `responderGrant`, `responderMove`, `responderReject`, `responderRelease`, `responderStart`, `responderTerminate`, `rotationEnd`, `rotationStart`, `textDrop`, `touch`, `wheel`
