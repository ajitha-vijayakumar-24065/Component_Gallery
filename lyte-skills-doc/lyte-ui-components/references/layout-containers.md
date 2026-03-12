# Layout & Container Components

Detailed reference for all Lyte layout and container components.

**Source path**: `ui-components/components/`

---

## Table of Contents

1. [lyte-modal](#lyte-modal)
2. [lyte-popover](#lyte-popover)
3. [lyte-drawer](#lyte-drawer)
4. [lyte-splitter](#lyte-splitter)
5. [lyte-layout](#lyte-layout)
6. [lyte-card](#lyte-card)
7. [lyte-gridstack](#lyte-gridstack)
8. [lyte-grouper](#lyte-grouper)

---

## lyte-modal

Modal dialog with transition animations (slide, zoom, fade), freeze layer overlay, draggable support, focus trapping, and multiple stacking.

**File**: `lyte-modal.js`  
**Dependencies**: lyte-wormhole  
**Child Elements**: `lyte-modal-header`, `lyte-modal-content`, `lyte-modal-footer`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropShow` | boolean | `false` | Show/hide the modal |
| `ltPropFreeze` | boolean | `true` | Show overlay/dimmer behind modal |
| `ltPropShowCloseButton` | boolean | `true` | Show close button |
| `ltPropCloseOnEscape` | boolean | `true` | Close on Escape key |
| `ltPropTransition` | object | `{animation:"slideFromTop", duration:"0.5"}` | Transition: slideFromTop, slideFromBottom, slideFromLeft, slideFromRight, zoomIn, fadeIn |
| `ltPropOffset` | object | `{top:"center", left:"center"}` | Position: center, or px values |
| `ltPropDimmer` | object | `{color:"#000", opacity:"0.5"}` | Dimmer overlay style |
| `ltPropDraggable` | boolean | `false` | Enable drag to move |
| `ltPropAllowMultiple` | boolean | `false` | Allow stacking modals |
| `ltPropScrollable` | boolean | `false` | Enable scroll inside modal |
| `ltPropMaxHeight` | string | — | Maximum height |
| `ltPropMaxWidth` | string | — | Maximum width |
| `ltPropWidth` | string | — | Fixed width |
| `ltPropHeight` | string | `"auto"` | Fixed height |
| `ltPropWrapperClass` | string | — | Custom CSS class |
| `ltPropBindToBody` | boolean | — | Append to body |
| `ltPropOverlayClose` | boolean | — | Close on overlay click |

### Methods (Callbacks)

- `onBeforeShow()` — Before showing (return false to prevent)
- `onShow()` — After shown
- `onBeforeClose()` — Before closing (return false to prevent)
- `onClose()` — After closed
- `onResize()` — On window resize

### Usage Example

```html
<lyte-modal lt-prop-show="{{showModal}}" lt-prop-width="500px"
    lt-prop-close-on-escape="true" lt-prop-draggable="true"
    on-close="{{action('onModalClose')}}">
    <lyte-modal-header>
        <h3>Modal Title</h3>
    </lyte-modal-header>
    <lyte-modal-content>
        <p>Modal body content goes here.</p>
    </lyte-modal-content>
    <lyte-modal-footer>
        <lyte-button lt-prop-appearance="primary" onclick="{{action('confirm')}}">
            OK
        </lyte-button>
    </lyte-modal-footer>
</lyte-modal>
```

---

## lyte-popover

Positioned popover panel anchored to an origin element with callout arrow, auto-alignment, boundary detection, and scroll/resize handling.

**File**: `lyte-popover.js`  
**Dependencies**: lyte-wormhole

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropShow` | boolean | `false` | Show/hide popover |
| `ltPropType` | string | `"callout"` | Type: callout (with arrow), box (no arrow) |
| `ltPropFreeze` | boolean | `true` | Show overlay |
| `ltPropShowCloseButton` | boolean | `true` | Show close button |
| `ltPropCloseOnEscape` | boolean | `true` | Close on Escape |
| `ltPropOriginElem` | string | — | CSS selector for anchor element |
| `ltPropPlacement` | string | — | Position: bottom, bottomLeft, bottomRight, top, topLeft, topRight, left, right |
| `ltPropDimmer` | object | `{color, opacity}` | Overlay style |
| `ltPropDraggable` | boolean | `false` | Enable drag |
| `ltPropMaxHeight` | string | — | Max height |
| `ltPropMaxWidth` | string | — | Max width |
| `ltPropAutoAlign` | boolean | — | Auto-adjust position |
| `ltPropCloseOnBodyClick` | boolean | — | Close on outside click |
| `ltPropCloseOnScroll` | boolean | — | Close on page scroll |
| `ltPropAnimation` | string | — | Animation: zoom |
| `ltPropBoundary` | object | — | Boundary element |

### Methods (Callbacks)

- `onBeforeShow`, `onShow`, `onBeforeClose`, `onClose`
- `onResize`, `onScroll`, `onPositionChange`

### Usage Example

```html
<lyte-button id="trigger-btn" onclick="{{action('togglePopover')}}">
    Open Popover
</lyte-button>

<lyte-popover lt-prop-show="{{showPopover}}" lt-prop-origin-elem="#trigger-btn"
    lt-prop-placement="bottom" lt-prop-type="callout"
    on-close="{{action('onPopoverClose')}}">
    <p>Popover content here</p>
</lyte-popover>
```

---

## lyte-drawer

Side panel drawer with overlay, inline, and mini variant layout options.

**File**: `lyte-drawer.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropShow` | boolean | `false` | Show/hide drawer |
| `ltPropType` | string | `"overlay"` | Type: overlay, inline, mini |
| `ltPropPosition` | string | `"left"` | Position: left, right |
| `ltPropWidth` | string | `"300px"` | Drawer width |
| `ltPropMiniWidth` | string | `"60px"` | Mini variant width |
| `ltPropFreeze` | boolean | `true` | Show overlay in overlay mode |
| `ltPropCloseOnEscape` | boolean | `true` | Close on Escape |
| `ltPropTransition` | object | — | Animation config |

### Methods (Callbacks)

- `onBeforeShow`, `onShow`, `onBeforeClose`, `onClose`

### Usage Example

```html
<lyte-drawer lt-prop-show="{{showDrawer}}" lt-prop-position="left"
    lt-prop-width="350px" lt-prop-type="overlay"
    on-close="{{action('onDrawerClose')}}">
    <div>Drawer content here — navigation, settings, etc.</div>
</lyte-drawer>
```

---

## lyte-splitter

Renders resizable split pane rows and columns with collapsible sections.

**File**: `lyte-splitter.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"row"` | Layout: row (horizontal), column (vertical) |
| `ltPropCollapsible` | boolean | `false` | Enable collapse on double-click |
| `ltPropResizable` | boolean | `true` | Enable resize |
| `ltPropMinSize` | string | — | Minimum pane size |

### Usage Example

```html
<lyte-splitter lt-prop-type="row">
    <lyte-split-pane lt-prop-size="30%">
        <div>Left pane</div>
    </lyte-split-pane>
    <lyte-split-pane lt-prop-size="70%">
        <div>Right pane</div>
    </lyte-split-pane>
</lyte-splitter>
```

---

## lyte-layout

Responsive grid layout system with rows/columns and configurable container sizes.

**File**: `lyte-layout.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropContainer` | string | — | Container size: small, medium, large, fluid |
| `ltPropGutter` | string | — | Gutter spacing between columns |

### Usage Example

```html
<lyte-layout lt-prop-container="fluid">
    <lyte-row>
        <lyte-column lt-prop-xs="12" lt-prop-md="6" lt-prop-lg="4">
            Column 1
        </lyte-column>
        <lyte-column lt-prop-xs="12" lt-prop-md="6" lt-prop-lg="4">
            Column 2
        </lyte-column>
    </lyte-row>
</lyte-layout>
```

---

## lyte-card

Card container with configurable size, alignment, background color, box shadow, and viewport-based lazy loading.

**File**: `lyte-card.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropSize` | string | `"medium"` | Size: small, medium, large |
| `ltPropBackgroundColor` | string | — | Card background color |
| `ltPropAlignment` | string | `"vertical"` | Content alignment: horizontal, vertical |
| `ltPropBoxShadow` | string | — | CSS box-shadow |
| `ltPropViewPort` | boolean | `false` | Lazy-render when in viewport |

### Usage Example

```html
<lyte-card lt-prop-size="medium" lt-prop-background-color="#fff"
    lt-prop-box-shadow="0 2px 8px rgba(0,0,0,0.1)">
    <lyte-card-header>Card Title</lyte-card-header>
    <lyte-card-body>Card content here</lyte-card-body>
    <lyte-card-footer>Card footer</lyte-card-footer>
</lyte-card>
```

---

## lyte-gridstack

Draggable and resizable grid layout with undo, best-fit, and column mode support.

**File**: `lyte-gridstack.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropColumns` | number | `12` | Number of grid columns |
| `ltPropCellHeight` | number | `60` | Cell height in px |
| `ltPropDraggable` | boolean | `true` | Enable drag |
| `ltPropResizable` | boolean | `true` | Enable resize |
| `ltPropMargin` | string | `"10px"` | Grid item margin |
| `ltPropAnimate` | boolean | `true` | Animate layout changes |

### Utilities

- `undo()` — Undo last action
- `bestFit()` — Auto-arrange items
- `addWidget(config)` — Add grid item programmatically

### Usage Example

```html
<lyte-gridstack lt-prop-columns="12" lt-prop-cell-height="80">
    <lyte-gridstack-item lt-prop-x="0" lt-prop-y="0" lt-prop-w="4" lt-prop-h="2">
        Widget 1
    </lyte-gridstack-item>
    <lyte-gridstack-item lt-prop-x="4" lt-prop-y="0" lt-prop-w="8" lt-prop-h="2">
        Widget 2
    </lyte-gridstack-item>
</lyte-gridstack>
```

---

## lyte-grouper

Groups child elements with horizontal/vertical alignment and line/fill appearance.

**File**: `lyte-grouper.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropAlignment` | string | `"horizontal"` | Layout: horizontal, vertical |
| `ltPropAppearance` | string | `"line"` | Appearance: line, fill |

### Usage Example

```html
<lyte-grouper lt-prop-alignment="horizontal">
    <lyte-grouper-item>Item 1</lyte-grouper-item>
    <lyte-grouper-item>Item 2</lyte-grouper-item>
    <lyte-grouper-item>Item 3</lyte-grouper-item>
</lyte-grouper>
```
