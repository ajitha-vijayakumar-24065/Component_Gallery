# Visualization & Utility Components

Detailed reference for Lyte visualization, interaction, and utility components.

**Source path**: `ui-components/components/`

---

## Table of Contents

1. [lyte-connect](#lyte-connect)
2. [lyte-counter](#lyte-counter)
3. [lyte-calculator](#lyte-calculator)
4. [lyte-code-snippet](#lyte-code-snippet)
5. [lyte-svg](#lyte-svg)
6. [lyte-slider](#lyte-slider)
7. [lyte-multislider](#lyte-multislider)
8. [lyte-circular-slider](#lyte-circular-slider)
9. [lyte-gradient-slider](#lyte-gradient-slider)
10. [lyte-dragdrop](#lyte-dragdrop)
11. [lyte-wormhole](#lyte-wormhole)
12. [lyte-accordion](#lyte-accordion)
13. [lyte-button](#lyte-button)

---

## lyte-connect

Interactive diagram/flowchart builder with draggable nodes, SVG connectors, zoom, undo/redo, and arrangement.

**File**: `lyte-connect.js` (also `lyte-connect/`)

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropNodes` | array | `[]` | Node definitions |
| `ltPropConnectors` | array | `[]` | Connector definitions between nodes |
| `ltPropZoom` | number | `1` | Zoom level |
| `ltPropDraggable` | boolean | `true` | Enable node dragging |
| `ltPropGrid` | boolean | `false` | Show grid |
| `ltPropGridSize` | number | `20` | Grid snap size |
| `ltPropMinZoom` | number | `0.1` | Minimum zoom level |
| `ltPropMaxZoom` | number | `3` | Maximum zoom level |

### Utilities

- `undo()`, `redo()` — Undo/redo actions
- `zoomIn()`, `zoomOut()` — Zoom controls
- `fitToView()` — Fit all nodes in viewport
- `arrange()` — Auto-arrange layout
- `addNode(config)`, `removeNode(id)` — Node management
- `addConnector(config)`, `removeConnector(id)` — Connector management

### Usage Example

```html
<lyte-connect lt-prop-nodes="{{nodes}}" lt-prop-connectors="{{connectors}}"
    lt-prop-draggable="true" lt-prop-grid="true"
    on-node-click="{{action('onNodeClick')}}"
    on-connector-add="{{action('onConnectorAdd')}}">
    <template is="registerYield" yield-name="lyte-connect-node">
        <div class="node">{{node.label}}</div>
    </template>
</lyte-connect>
```

---

## lyte-counter

Animated number counter with easing, grouping, prefix/suffix, and decimal support.

**File**: `lyte-counter.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropValue` | number | `0` | Target value |
| `ltPropStartValue` | number | `0` | Starting value |
| `ltPropDuration` | number | `2000` | Animation duration (ms) |
| `ltPropEasing` | string | `"linear"` | Easing function |
| `ltPropPrefix` | string | — | Prefix text (e.g., "$") |
| `ltPropSuffix` | string | — | Suffix text (e.g., "%") |
| `ltPropDecimals` | number | `0` | Decimal places |
| `ltPropGrouping` | boolean | `false` | Thousands separator |
| `ltPropGroupSeparator` | string | `","` | Grouping separator |

### Usage Example

```html
<lyte-counter lt-prop-value="{{totalRevenue}}" lt-prop-duration="1500"
    lt-prop-prefix="$" lt-prop-grouping="true" lt-prop-decimals="2">
</lyte-counter>
```

---

## lyte-calculator

Full scientific calculator with basic and advanced operation modes.

**File**: `lyte-calculator.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"basic"` | Mode: basic, scientific |
| `ltPropValue` | string | — | Current value |

### Usage Example

```html
<lyte-calculator lt-prop-type="scientific" 
    on-calculate="{{action('onCalculate')}}">
</lyte-calculator>
```

---

## lyte-code-snippet

Displays syntax-highlighted code with line numbers and copy-to-clipboard functionality.

**File**: `lyte-code-snippet.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropCode` | string | — | Code content |
| `ltPropLanguage` | string | — | Programming language for highlighting |
| `ltPropLineNumbers` | boolean | `true` | Show line numbers |
| `ltPropCopyButton` | boolean | `true` | Show copy button |
| `ltPropTheme` | string | — | Syntax theme |
| `ltPropHighlightLines` | array | — | Lines to highlight |

### Usage Example

```html
<lyte-code-snippet lt-prop-language="javascript" lt-prop-line-numbers="true"
    lt-prop-copy-button="true">
    <pre>
function hello() {
    console.log("Hello, World!");
}
    </pre>
</lyte-code-snippet>
```

---

## lyte-svg

Simple SVG icon renderer using xlink:href path with viewBox and class support.

**File**: `lyte-svg.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropHref` | string | — | SVG sprite href path |
| `ltPropViewBox` | string | — | SVG viewBox |
| `ltPropClass` | string | — | CSS class |
| `ltPropWidth` | string | — | Icon width |
| `ltPropHeight` | string | — | Icon height |

### Usage Example

```html
<lyte-svg lt-prop-href="/icons/sprite.svg#icon-settings" lt-prop-view-box="0 0 24 24"
    lt-prop-width="24px" lt-prop-height="24px">
</lyte-svg>
```

---

## lyte-slider

Selects a value from a range with draggable handler, scale markers, discrete steps, tooltips, and scale labels.

**File**: `lyte-slider.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropMin` | number | — | Minimum value |
| `ltPropMax` | number | — | Maximum value |
| `ltPropValue` | string | — | Current value |
| `ltPropStep` | string | — | Step increment |
| `ltPropDirection` | string | `"lyteHorizontal"` | Direction: lyteHorizontal, lyteVertical |
| `ltPropWidth` | string | — | Slider width |
| `ltPropHeight` | string | — | Slider height |
| `ltPropFillColor` | string | — | Fill track color |
| `ltPropNonFillColor` | string | — | Empty track color |
| `ltPropDiscrete` | string | — | Discrete steps |
| `ltPropScaleInterval` | string | — | Scale marker interval |
| `ltPropRangeHandler` | boolean | — | Enable range mode |
| `ltPropMinValue` | string | — | Range min value |
| `ltPropMaxValue` | string | — | Range max value |
| `ltPropTooltip` | boolean | — | Show value tooltip |
| `ltPropDisabled` | boolean | — | Disable slider |
| `ltPropScaleUnit` | string | — | Scale unit label |
| `ltPropAria` | boolean | — | Enable ARIA |

### Methods (Callbacks)

- `onSelect(value)` — Value selected
- `onChange(value)` — Value changed during drag

### Usage Example

```html
<lyte-slider lt-prop-min="0" lt-prop-max="100" lt-prop-value="{{volume}}"
    lt-prop-step="5" lt-prop-tooltip="true" lt-prop-fill-color="#4CAF50"
    on-change="{{action('onVolumeChange')}}">
</lyte-slider>

<!-- Range slider -->
<lyte-slider lt-prop-min="0" lt-prop-max="1000" lt-prop-range-handler="true"
    lt-prop-min-value="{{priceMin}}" lt-prop-max-value="{{priceMax}}"
    lt-prop-scale-unit="$">
</lyte-slider>
```

---

## lyte-multislider

Multi-handle range slider for selecting one or more ranges with scale and tooltips.

**File**: `lyte-multislider.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropMin` | number | — | Minimum value |
| `ltPropMax` | number | — | Maximum value |
| `ltPropValues` | array | `[]` | Handle values |
| `ltPropStep` | number | — | Step increment |
| `ltPropTooltip` | boolean | `false` | Show tooltips |
| `ltPropDisabled` | boolean | `false` | Disable slider |

---

## lyte-circular-slider

SVG-based circular/radial slider with draggable handle for value selection.

**File**: `lyte-circular-slider.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropMin` | number | `0` | Minimum value |
| `ltPropMax` | number | `100` | Maximum value |
| `ltPropValue` | number | — | Current value |
| `ltPropStep` | number | `1` | Step increment |
| `ltPropSize` | number | — | Circle diameter in px |
| `ltPropStrokeWidth` | number | — | Track stroke width |
| `ltPropColor` | string | — | Fill color |

### Usage Example

```html
<lyte-circular-slider lt-prop-min="0" lt-prop-max="360" lt-prop-value="{{angle}}"
    lt-prop-size="150" lt-prop-step="15"
    on-change="{{action('onAngleChange')}}">
</lyte-circular-slider>
```

---

## lyte-gradient-slider

Gradient color stop slider with insertable/removable draggable color stops.

**File**: `lyte-gradient-slider.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropStops` | array | `[]` | Color stop data: `[{color, position}]` |
| `ltPropDirection` | string | `"horizontal"` | Direction: horizontal, vertical |
| `ltPropWidth` | string | — | Slider width |
| `ltPropHeight` | string | — | Slider height |

### Usage Example

```html
<lyte-gradient-slider lt-prop-stops="{{gradientStops}}" lt-prop-direction="horizontal"
    on-change="{{action('onGradientChange')}}">
</lyte-gradient-slider>
```

---

## lyte-dragdrop

Two-panel drag-and-drop for moving items between available and selected lists.

**File**: `lyte-dragdrop.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropAvailable` | array | `[]` | Available items |
| `ltPropSelected` | array | `[]` | Selected items |
| `ltPropUserValue` | string | — | Display key |
| `ltPropSystemValue` | string | — | Value key |

### Usage Example

```html
<lyte-dragdrop lt-prop-available="{{availableItems}}" lt-prop-selected="{{selectedItems}}"
    lt-prop-user-value="name" lt-prop-system-value="id"
    on-change="{{action('onDragDropChange')}}">
</lyte-dragdrop>
```

---

## lyte-wormhole

Portal utility component for appending DOM content anywhere in the document hierarchy (typically to the body).

**File**: `lyte-wormhole.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropTarget` | string | `"body"` | Target selector to append to |
| `ltPropShow` | boolean | `true` | Show/hide content |

### Usage Example

```html
<lyte-wormhole lt-prop-target="body">
    <!-- Content is teleported to body -->
    <div class="overlay">Overlay content</div>
</lyte-wormhole>
```

This component is primarily used internally by lyte-modal, lyte-popover, lyte-alert, etc. to ensure overlays render at the top level of the DOM tree.

---

## lyte-accordion

Accordion with expandable/collapsible content panels for presenting information in a limited space.

**File**: `lyte-accordion.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropDuration` | string | `"0.2s"` | Animation duration |
| `ltPropHeight` | string | — | Fixed panel height |
| `ltPropExclusive` | boolean | `true` | Only one panel open at a time |
| `ltPropDynamic` | boolean | `false` | Dynamic content |
| `ltPropNested` | boolean | `false` | Support nested accordions |
| `ltPropPreventAutoScroll` | boolean | `false` | Prevent auto-scroll to open panel |

### Methods (Callbacks)

- `onChanged(panel)` — Panel state changed
- `onOpen(panel)` — Panel opened
- `onClose(panel)` — Panel closed
- `onBeforeClose(panel)` — Before closing (return false to prevent)
- `onBeforeOpen(panel)` — Before opening (return false to prevent)

### Usage Example

```html
<lyte-accordion lt-prop-exclusive="true" lt-prop-duration="0.3s"
    on-open="{{action('onPanelOpen')}}">
    <lyte-accordion-item>
        <lyte-accordion-header>Section 1</lyte-accordion-header>
        <lyte-accordion-body>Content for section 1</lyte-accordion-body>
    </lyte-accordion-item>
    <lyte-accordion-item>
        <lyte-accordion-header>Section 2</lyte-accordion-header>
        <lyte-accordion-body>Content for section 2</lyte-accordion-body>
    </lyte-accordion-item>
</lyte-accordion>
```

---

## lyte-button

Renders a button with configurable appearance, size, type, keyboard shortcut support, and focus/blur/click utilities.

**File**: `lyte-button.js`  
**Dependencies**: lyte-shortcut plugin

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropName` | string | — | Button name |
| `ltPropText` | string | — | Button text |
| `ltPropDisabled` | boolean | `false` | Disable button |
| `ltPropAutofocus` | boolean | `false` | Auto-focus on render |
| `ltPropAppearance` | string | `"default"` | Appearance: default, primary, secondary, success, failure |
| `ltPropType` | string | `"button"` | Type: button, submit, reset |
| `ltPropSize` | string | `"default"` | Size: extra-small, small, medium, large |
| `ltPropBackgroundColor` | string | — | Background color |
| `ltPropColor` | string | — | Text color |
| `lyteShortcut` | string | — | Keyboard shortcut |
| `ltPropClass` | string | — | CSS class |
| `ltPropValue` | string | — | Button value |
| `ltPropTabindex` | string | — | Tab index |

### Utilities

- `focus()` — Focus button
- `blur()` — Remove focus
- `click()` — Programmatic click

### Usage Example

```html
<lyte-button lt-prop-appearance="primary" lt-prop-size="medium"
    lt-prop-text="Save Changes" lyte-shortcut="ctrl+s"
    onclick="{{action('onSave')}}">
</lyte-button>

<lyte-button lt-prop-appearance="failure" lt-prop-disabled="{{!canDelete}}"
    onclick="{{action('onDelete')}}">
    Delete
</lyte-button>
```
