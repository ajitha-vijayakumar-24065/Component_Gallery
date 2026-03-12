# Feedback & Overlay Components

Detailed reference for all Lyte feedback, notification, and overlay components.

**Source path**: `ui-components/components/`

---

## Table of Contents

1. [lyte-alert](#lyte-alert)
2. [lyte-banner](#lyte-banner)
3. [lyte-notice](#lyte-notice)
4. [lyte-messagebox](#lyte-messagebox)
5. [lyte-tooltip](#lyte-tooltip)
6. [lyte-hovercard](#lyte-hovercard)
7. [lyte-loader](#lyte-loader)
8. [lyte-progressbar](#lyte-progressbar)
9. [lyte-badge](#lyte-badge)
10. [lyte-tour](#lyte-tour)

---

## lyte-alert

Alert dialog with configurable type, messages, buttons, and dimmer overlay.

**File**: `lyte-alert.js`  
**Dependencies**: lyte-button, lyte-wormhole

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | — | Alert type: success, error, warning, info, confirm |
| `ltPropShow` | boolean | `false` | Show/hide alert |
| `ltPropHeading` | string | — | Alert heading text |
| `ltPropPrimaryMessage` | string | — | Primary message |
| `ltPropSecondaryMessage` | string | — | Secondary message |
| `ltPropButtons` | array | `[]` | Button config: `[{type, text, appearance}]` |
| `ltPropButtonPosition` | string | `"right"` | Button alignment: left, center, right |
| `ltPropShowCloseButton` | boolean | `true` | Show close button |
| `ltPropCloseOnEscape` | boolean | `true` | Close on Escape |
| `ltPropDimmer` | object | `{color, opacity}` | Overlay style |
| `ltPropAnimation` | string | `"slideDown"` | Animation: slideDown, zoomIn |
| `ltPropTop` | string | `"40px"` | Top offset |
| `ltPropAllowMultiple` | boolean | `false` | Allow stacking |
| `ltPropYield` | boolean | `false` | Use custom yield content |
| `ltPropContentAlign` | string | `"left"` | Content alignment: left, center |
| `ltPropWrapperClass` | string | — | Custom wrapper class |

### Usage Example

```html
<lyte-alert lt-prop-type="confirm" lt-prop-show="{{showAlert}}"
    lt-prop-heading="Confirm Delete"
    lt-prop-primary-message="Are you sure you want to delete this item?"
    lt-prop-buttons='[{"type":"accept","text":"Delete","appearance":"failure"},{"type":"reject","text":"Cancel"}]'
    lt-prop-button-position="right"
    on-accept="{{action('onDeleteConfirm')}}"
    on-reject="{{action('onDeleteCancel')}}">
</lyte-alert>
```

---

## lyte-banner

Banner notification — floating (via modal) or inline, with show/hide transitions and close button.

**File**: `lyte-banner.js`  
**Dependencies**: lyte-modal (when floating)

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropShow` | boolean | `false` | Show/hide banner |
| `ltPropFloating` | boolean | `true` | Floating mode (using modal) |
| `ltPropInline` | boolean | `false` | Inline mode |
| `ltPropPosition` | string | `"top"` | Position: top, bottom |
| `ltPropShowCloseButton` | boolean | `true` | Show close button |
| `ltPropTransition` | object | `{animation:"slideFromTop", duration:"0.5"}` | Animation config |
| `ltPropOffset` | object | `{left, top, right, bottom}` | Position offset |
| `ltPropWidth` | string | `"100%"` | Banner width |
| `ltPropHeight` | string | `"auto"` | Banner height |
| `ltPropInitialSpacing` | string | `"0px"` | First banner spacing |
| `ltPropBannerSpacing` | string | `"2px"` | Spacing between banners |

### Methods (Callbacks)

- `onBeforeShow`, `onShow`, `onBeforeClose`, `onClose`

### Usage Example

```html
<lyte-banner lt-prop-show="{{showBanner}}" lt-prop-position="top"
    lt-prop-floating="true" on-close="{{action('onBannerClose')}}">
    <div class="banner-content">
        <span>New version available! Please refresh.</span>
    </div>
</lyte-banner>
```

---

## lyte-notice

Simple notice/alert banner with configurable type-based styling.

**File**: `lyte-notice.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | — | Type: success, error, warning, info |
| `ltPropMessage` | string | — | Notice message |
| `ltPropShow` | boolean | `false` | Show/hide notice |

### Usage Example

```html
<lyte-notice lt-prop-type="warning" lt-prop-show="true"
    lt-prop-message="This action cannot be undone.">
</lyte-notice>
```

---

## lyte-messagebox

Notification message box with type variants (success, error, warning, info) and auto-dismiss.

**File**: `lyte-messagebox.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | — | Type: success, error, warning, info |
| `ltPropMessage` | string | — | Message text |
| `ltPropShow` | boolean | `false` | Show message box |
| `ltPropDuration` | number | `3000` | Auto-dismiss duration (ms) |
| `ltPropPosition` | string | `"top-right"` | Position: top-right, top-left, bottom-right, bottom-left |
| `ltPropShowCloseButton` | boolean | `true` | Show close button |

### Usage Example

```html
<lyte-messagebox lt-prop-type="success" lt-prop-show="{{showMessage}}"
    lt-prop-message="Record saved successfully!"
    lt-prop-duration="3000" lt-prop-position="top-right">
</lyte-messagebox>
```

---

## lyte-tooltip

Shows contextual information related to an element on hover or focus.

**File**: `lyte-tooltip.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropKeepAlive` | boolean | `false` | Keep tooltip alive when hovering tooltip itself |
| `ltPropTooltipConfig` | object | — | Config: position (left/right/top/bottom/followcursor), appearance (box/callout), margin, showdelay, hidedelay, maxdisplaytime, keeptooltip, hideOnClick |
| `ltPropIgnoreClass` | string | `"lyteTooltipIgnore"` | Class to ignore for tooltip |
| `ltPropAria` | boolean | `false` | Enable ARIA |

### Usage Example

```html
<lyte-tooltip lt-prop-tooltip-config='{"position":"top","appearance":"callout","showdelay":200}'>
    <template is="registerYield" yield-name="lyte-tooltip-content">
        <span>Helpful tooltip text</span>
    </template>
    <lyte-tooltip-trigger>
        <button>Hover me</button>
    </lyte-tooltip-trigger>
</lyte-tooltip>
```

---

## lyte-hovercard

Tooltip-like card that appears on hover with configurable delay, placement, and cursor following.

**File**: `lyte-hovercard.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropQuery` | string | — | CSS selector for trigger elements |
| `ltPropPlacement` | string | `"bottom"` | Position: top, bottom, left, right |
| `ltPropDelay` | number | `200` | Show delay in ms |
| `ltPropHideDelay` | number | `200` | Hide delay in ms |
| `ltPropFollowCursor` | boolean | `false` | Follow mouse cursor |

### Usage Example

```html
<lyte-hovercard lt-prop-query=".hoverable" lt-prop-placement="bottom"
    lt-prop-delay="300">
    <template is="registerYield" yield-name="lyte-hovercard-content">
        <div class="card-preview">
            <img src="{{item.avatar}}">
            <p>{{item.name}}</p>
        </div>
    </template>
</lyte-hovercard>
```

---

## lyte-loader

Loading spinner overlay with progress bar, timeout handling, and inline/wormhole modes.

**File**: `lyte-loader.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropShow` | boolean | `false` | Show/hide loader |
| `ltPropType` | string | `"overlay"` | Type: overlay, inline |
| `ltPropMessage` | string | — | Loading message |
| `ltPropProgress` | number | — | Progress percentage (0-100) |
| `ltPropTimeout` | number | — | Timeout in ms |
| `ltPropYield` | boolean | `false` | Custom loader content |

### Usage Example

```html
<lyte-loader lt-prop-show="{{isLoading}}" lt-prop-message="Loading data..."
    lt-prop-type="overlay">
</lyte-loader>
```

---

## lyte-progressbar

Progress bar supporting bar, circle, vertical, and stacked types with animation.

**File**: `lyte-progressbar.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropValue` | number | `0` | Current progress value |
| `ltPropMax` | number | `100` | Maximum value |
| `ltPropType` | string | `"bar"` | Type: bar, circle, vertical, stacked |
| `ltPropShowLabel` | boolean | `false` | Show percentage label |
| `ltPropColor` | string | — | Progress bar color |
| `ltPropHeight` | string | — | Bar height |
| `ltPropWidth` | string | — | Bar width |
| `ltPropAnimation` | boolean | `false` | Animate progress |
| `ltPropStriped` | boolean | `false` | Show striped pattern |
| `ltPropData` | array | — | Stacked segments data |

### Usage Example

```html
<!-- Simple bar -->
<lyte-progressbar lt-prop-value="{{progress}}" lt-prop-max="100"
    lt-prop-show-label="true" lt-prop-color="#4CAF50">
</lyte-progressbar>

<!-- Circle progress -->
<lyte-progressbar lt-prop-type="circle" lt-prop-value="75"
    lt-prop-width="120px" lt-prop-show-label="true">
</lyte-progressbar>
```

---

## lyte-badge

Notification badge with positioned count display and max length truncation.

**File**: `lyte-badge.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | string | — | Badge content (number/text) |
| `ltPropPosition` | string | `"topRight"` | Position: topRight, topLeft, bottomRight, bottomLeft |
| `ltPropMaxLength` | number | `0` | Max digits before truncation (99+) |
| `ltPropBadgeStyle` | object | `{}` | Custom badge styles |

### Usage Example

```html
<lyte-badge lt-prop-data="{{unreadCount}}" lt-prop-position="topRight"
    lt-prop-max-length="2">
    <button>Notifications</button>
</lyte-badge>
```

---

## lyte-tour

Guided product tour/walkthrough with hints, steps, callout arrows, freeze layer, and keyboard navigation.

**File**: `lyte-tour.js` (also `lyteTour/`)

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropSteps` | array | `[]` | Tour step definitions: `[{target, title, content, position}]` |
| `ltPropShow` | boolean | `false` | Start/stop tour |
| `ltPropCurrentStep` | number | `0` | Current step index |
| `ltPropFreeze` | boolean | `true` | Freeze background |
| `ltPropShowButtons` | boolean | `true` | Show next/prev/done buttons |
| `ltPropShowStepCount` | boolean | `true` | Show step counter |
| `ltPropCloseOnEscape` | boolean | `true` | Close on Escape |
| `ltPropKeyboardNavigation` | boolean | `true` | Arrow key navigation |

### Usage Example

```html
<lyte-tour lt-prop-show="{{showTour}}" lt-prop-steps="{{tourSteps}}"
    lt-prop-freeze="true" lt-prop-keyboard-navigation="true"
    on-complete="{{action('onTourComplete')}}">
</lyte-tour>
```

Where `tourSteps` is:
```js
[
    { target: "#welcome-btn", title: "Welcome!", content: "Click here to start", position: "bottom" },
    { target: "#sidebar", title: "Navigation", content: "Use the sidebar to navigate", position: "right" },
    { target: "#settings", title: "Settings", content: "Configure your preferences", position: "left" }
]
```
