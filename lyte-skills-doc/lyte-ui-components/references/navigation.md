# Navigation Components

Detailed reference for all Lyte navigation components.

**Source path**: `ui-components/components/`

---

## Table of Contents

1. [lyte-tabs](#lyte-tabs)
2. [lyte-breadcrumb](#lyte-breadcrumb)
3. [lyte-nav](#lyte-nav)
4. [lyte-navigator](#lyte-navigator)
5. [lyte-step](#lyte-step)
6. [lyte-menu](#lyte-menu)
7. [lyte-skip-to](#lyte-skip-to)
8. [lyte-keyboard-navigator](#lyte-keyboard-navigator)

---

## lyte-tabs

Tabbed interface with support for positioning, collapse mode, close icons, nested tabs, and overflow menu.

**File**: `lyte-tabs.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropActiveClass` | string | `"lyteTabActive"` | CSS class for active tab |
| `ltPropHover` | string | `"lyteTabHover"` | CSS class on hover |
| `ltPropPosition` | object | `{pos:"top", align:"left"}` | Tab bar position: top, bottom, left, right; alignment: left, center, right |
| `ltPropCloseIcon` | boolean | `false` | Show close icon per tab |
| `ltPropHeight` | string | `"400px"` | Tab content height |
| `ltPropType` | string | — | Type: "collapse" for accordion-style |
| `ltPropTabStyle` | string | — | Style: "nested" for nested tabs |
| `ltPropMaxWidth` | string | `"90%"` | Max width before overflow menu |
| `ltPropCurrentTab` | object | `{index, name}` | Currently active tab |
| `ltPropMenuWrapperClass` | string | — | Class for overflow menu |

### Methods (Callbacks)

- `onBeforeOpen(tab)`, `onOpen(tab)` — Tab opening
- `onBeforeDelete(tab)`, `onDelete(tab)` — Tab deletion
- `onBeforeMenuOpen`, `onMenuOpen`, `onBeforeMenuClose`, `onMenuClose` — Overflow menu
- `onMenuClick(item)`, `onBeforeMenuRender`, `onAfterMenuRender`

### Utilities

- `addTab(config)` — Add a new tab
- `deleteTab(index)` — Delete tab by index
- `openTab(index)` — Open tab by index
- `enableTab(index)` — Enable a disabled tab
- `disableTab(index)` — Disable a tab
- `addCloseIcon(index)` — Add close icon to a tab

### Usage Example

```html
<lyte-tabs lt-prop-position='{"pos":"top","align":"left"}' lt-prop-close-icon="true"
    on-open="{{action('onTabOpen')}}">
    <lyte-tab-head>
        <lyte-tab-item data-tab-name="tab1">Dashboard</lyte-tab-item>
        <lyte-tab-item data-tab-name="tab2">Users</lyte-tab-item>
        <lyte-tab-item data-tab-name="tab3">Settings</lyte-tab-item>
    </lyte-tab-head>
    <lyte-tab-body>
        <lyte-tab-content data-tab-name="tab1">Dashboard content</lyte-tab-content>
        <lyte-tab-content data-tab-name="tab2">Users content</lyte-tab-content>
        <lyte-tab-content data-tab-name="tab3">Settings content</lyte-tab-content>
    </lyte-tab-body>
</lyte-tabs>
```

---

## lyte-breadcrumb

Indicates the current navigation position in a page hierarchy with navigable crumb items.

**File**: `lyte-breadcrumb.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropClass` | string | `"lyteBreadcrumbSlash"` | Style class: lyteBreadcrumbSlash, lyteBreadcrumbArrow, lyteBreadcrumbBullet |
| `ltPropData` | array | `[]` | Breadcrumb items array |
| `ltPropActiveClass` | string | `"lyteActive"` | Active item class |
| `ltPropCompletedClass` | string | `"lyteCompleted"` | Completed item class |
| `ltPropYield` | boolean | `false` | Use custom yield content |
| `ltPropLabel` | string | — | Key for label in data items |
| `ltPropOption` | string | — | Key for option/number in data items |
| `ltPropAria` | boolean | `false` | Enable ARIA attributes |
| `ltPropType` | string | — | Alternate type with dropdown overflow |

### Methods (Callbacks)

- `onClick(item)` — Crumb item clicked

### Utilities

- `modifyCrumbItems(items)` — Dynamically update breadcrumb items

### Usage Example

```html
<lyte-breadcrumb lt-prop-data="{{breadcrumbs}}" lt-prop-label="name"
    lt-prop-class="lyteBreadcrumbArrow" lt-prop-aria="true"
    on-click="{{action('onCrumbClick')}}">
</lyte-breadcrumb>
```

Where `breadcrumbs` is:
```js
[
    { name: "Home", url: "/" },
    { name: "Products", url: "/products" },
    { name: "Detail", url: "/products/123" }
]
```

---

## lyte-nav

Navigation bar with sub-menus, item selection callbacks, and menu yielding.

**File**: `lyte-nav.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Navigation items |
| `ltPropActiveClass` | string | — | Active item CSS class |
| `ltPropOrientation` | string | `"horizontal"` | Orientation: horizontal, vertical |
| `ltPropYield` | boolean | `false` | Use yield for custom rendering |

### Methods (Callbacks)

- `onSelect(item)` — Navigation item selected
- `onMenuOpen(item)` — Sub-menu opened

### Usage Example

```html
<lyte-nav lt-prop-data="{{navItems}}" lt-prop-orientation="horizontal"
    on-select="{{action('onNavSelect')}}">
</lyte-nav>
```

---

## lyte-navigator

Page navigator with default (record range) and simple (numbered pagination) types.

**File**: `lyte-navigator.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"default"` | Type: default (record range), simple (page numbers) |
| `ltPropTotalRecords` | number | — | Total number of records |
| `ltPropRecordsPerPage` | number | `10` | Records per page |
| `ltPropCurrentPage` | number | `1` | Current page number |
| `ltPropMaxPages` | number | — | Max page buttons to show |
| `ltPropShowFirst` | boolean | `true` | Show first page button |
| `ltPropShowLast` | boolean | `true` | Show last page button |

### Methods (Callbacks)

- `onNavigate(page)` — Page changed
- `onRecordsPerPageChange(count)` — Records per page changed

### Usage Example

```html
<lyte-navigator lt-prop-type="simple" lt-prop-total-records="{{totalCount}}"
    lt-prop-records-per-page="20" lt-prop-current-page="{{currentPage}}"
    on-navigate="{{action('onPageChange')}}">
</lyte-navigator>
```

---

## lyte-step

Step/wizard indicator showing navigational stages with auto-separators and next/previous/goto utilities.

**File**: `lyte-step.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Step items |
| `ltPropActiveIndex` | number | `0` | Currently active step index |
| `ltPropOrientation` | string | `"horizontal"` | Layout: horizontal, vertical |
| `ltPropCompletedClass` | string | — | CSS class for completed steps |
| `ltPropActiveClass` | string | — | CSS class for active step |
| `ltPropClickable` | boolean | `false` | Allow clicking to navigate |

### Utilities

- `next()` — Go to next step
- `previous()` — Go to previous step
- `goTo(index)` — Jump to specific step

### Usage Example

```html
<lyte-step lt-prop-data="{{steps}}" lt-prop-active-index="{{currentStep}}"
    lt-prop-clickable="true" lt-prop-orientation="horizontal">
</lyte-step>
```

Where `steps` is:
```js
[
    { label: "Personal Info" },
    { label: "Address" },
    { label: "Payment" },
    { label: "Confirm" }
]
```

---

## lyte-menu

Context menu with grouped options, descriptions, keyboard navigation, submenus, freeze layers, and ARIA support.

**File**: `lyte-menu.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropContent` | array | — | Menu items array |
| `ltPropQuery` | string | — | CSS selector for trigger elements |
| `ltPropEvent` | string | — | Trigger event (contextmenu, click, etc.) |
| `ltPropYield` | boolean | — | Use yield for custom menu content |
| `ltPropUserValue` | string | — | Display key in content items |
| `ltPropSystemValue` | string | — | Value key in content items |
| `ltPropCallout` | boolean | — | Show callout arrow |
| `ltPropPosition` | string | — | Position placement |
| `ltPropFreeze` | boolean | — | Freeze background |
| `ltPropShow` | boolean | — | Show/hide programmatically |
| `ltPropWidth` | string | — | Menu width |
| `ltPropHeight` | string | — | Menu height |
| `ltPropScope` | string | — | Container scope |
| `ltPropBindToBody` | boolean | — | Append to body |
| `ltPropAria` | boolean | — | Enable ARIA |

### Methods (Callbacks)

- `onBeforeOpen`, `onOpen`, `onBeforeClose`, `onClose`
- `onMenuClick(item)` — Menu item clicked
- `onPositionChanged` — Position recalculated

### Usage Example

```html
<!-- Right-click context menu -->
<lyte-menu lt-prop-query=".contextable" lt-prop-event="contextmenu"
    lt-prop-content="{{menuItems}}" lt-prop-user-value="label" lt-prop-system-value="action"
    on-menu-click="{{action('onMenuClick')}}">
</lyte-menu>
```

---

## lyte-skip-to

Accessibility skip-navigation component for keyboard users to jump to specific DOM targets.

**File**: `lyte-skip-to.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropTarget` | string | — | CSS selector for skip target |
| `ltPropLabel` | string | `"Skip to content"` | Label text |

### Usage Example

```html
<lyte-skip-to lt-prop-target="#main-content" lt-prop-label="Skip to main content">
</lyte-skip-to>
```

---

## lyte-keyboard-navigator

Enables keyboard arrow-key navigation within a parent container's child elements.

**File**: `lyte-keyboard-navigator.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropQuery` | string | — | CSS selector for navigable children |
| `ltPropOrientation` | string | `"vertical"` | Navigation direction: vertical, horizontal, grid |
| `ltPropActiveClass` | string | — | CSS class for focused item |
| `ltPropScope` | string | — | Parent container selector |

### Usage Example

```html
<lyte-keyboard-navigator lt-prop-query=".list-item" lt-prop-orientation="vertical"
    lt-prop-active-class="focused">
    <div class="list-item">Item 1</div>
    <div class="list-item">Item 2</div>
    <div class="list-item">Item 3</div>
</lyte-keyboard-navigator>
```
