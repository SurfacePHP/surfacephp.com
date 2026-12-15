---
editLink: false
---

# Graphics & charts

[All components](./components) · Linux SDK 0.4.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.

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

**Props:** `commands`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `press`, `pressDown`, `pressUp`, `focus`, `blur`

## Cell

`nsh-base`

**Props:** `x`, `y`, `value`, `color`, `cornerRadii`, `stagger`, `inactiveOpacity`, `label`, `labelClass`, `labelStyle`, `hoverCellClass`, `hoverCellStyle`

## Dot

`nsh-base`

**Props:** `value`, `r`, `rScale`, `stagger`, `inactiveOpacity`, `color`, `hitRadius`, `scale`, `hoverDotClass`, `hoverDotStyle`

## GpuView

`core-primitive`

**Props:** `renderer`, `name`, `rendererName`, `props`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `native`, `press`, `pressDown`, `pressUp`, `focus`, `blur`

## Grid

`nsh-base`

**Props:** `x`, `y`, `scale`, `ticks`

## Image

`core-primitive`

**Props:** `src`, `path`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `loadStart`, `load`, `loadEnd`, `error`, `progress`, `press`, `pressDown`, `pressUp`, `focus`, `blur`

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

## ShaderView

`core-primitive`

**Props:** `source`, `shader`, `uniforms`, `paused`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `press`, `pressDown`, `pressUp`, `focus`, `blur`

## Svg

`core-primitive`

**Props:** `src`, `path`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `press`, `pressDown`, `pressUp`, `focus`, `blur`

## Treemap

`nsh-base`

**Props:** `id`, `parent`, `value`, `sort`, `ratio`, `paddingInner`, `paddingOuter`, `paddingTop`, `cornerRadii`, `color`, `colorValue`, `leafClass`, `leafStyle`, `groupClass`, `groupStyle`, `inactiveOpacity`, `label`, `valueLabel`, `labelPlacement`, `labelClass`, `labelStyle`, `valueLabelClass`, `valueLabelStyle`, `groupLabel`, `groupLabelClass`, `groupLabelStyle`, `stagger`, `hoverClass`, `hoverStyle`

## Video

`core-primitive`

**Props:** `url`, `src`, `poster`, `paused`, `muted`, `volume`, `rate`, `repeat`, `controls`, `progressInterval`, `audioSession`, `style`, `testID`, `disabled`, `focusable`, `animations`, `accessible`, `accessibilityLabel`, `accessibilityHint`, `accessibilityElementsHidden`, `accessibilityRole`, `accessibilityState`, `accessibilityLiveRegion`, `accessibilityDescription`

**Events:** `loadStart`, `load`, `progress`, `end`, `buffer`, `error`, `press`, `pressDown`, `pressUp`, `focus`, `blur`
