---
name: lyte-ui-components
description: How to use Lyte framework UI components — the full library of 85+ pre-built custom elements for building rich web interfaces. Covers all component tags, properties (ltProp*), methods, events, utilities, dependencies, and usage patterns for components like lyte-input, lyte-dropdown, lyte-modal, lyte-table, lyte-calendar, lyte-tabs, lyte-popover, lyte-tree, lyte-fileupload, lyte-carousel, lyte-scheduler, lyte-kanban, lyte-connect, lyte-colorpicker, lyte-rating, lyte-tag, lyte-tour, lyte-video, and many more. Use this skill whenever the user asks about using any Lyte UI component, wants to know which component to use for a particular UI need, asks about component properties or configuration, needs help with component events or methods, is building forms with lyte-input/lyte-checkbox/lyte-dropdown, laying out pages with lyte-modal/lyte-drawer/lyte-splitter, displaying data with lyte-table/lyte-tree/lyte-kanban, or anything involving Lyte custom elements — even if they just say "add a dropdown", "show a modal", "create a table", "build a form", or "I need a date picker" in a Lyte project.
---

# Lyte UI Components

Lyte UI Components is a comprehensive library of 85+ custom elements built on the Lyte framework for creating rich, accessible web interfaces. Each component is a native custom element registered via `Lyte.Component.register()`.

## File Paths

All component files are located at:
```
ui-components/components/<component-name>.js
```

CSS theme files are at:
```
ui-components/theme/compiledCSS/default/ltr/lyte-ui-<component>.css
```

## Quick Reference — All Components

| Category | Components |
|----------|-----------|
| **Form Inputs** | lyte-input, lyte-checkbox, lyte-radiobutton, lyte-dropdown, lyte-number, lyte-tag, lyte-text, lyte-search, lyte-autocomplete, lyte-combobox, lyte-multi-dropdown, lyte-treeselect, lyte-checkbox-group, lyte-radiobutton-group, lyte-button-group, lyte-fileupload, lyte-signature, lyte-colorpicker, lyte-emoji, lyte-rating |
| **Date & Time** | lyte-calendar, lyte-dateselect, lyte-daterangepicker, lyte-datemultiselect, lyte-datetime-input, lyte-time-picker, lyte-clock |
| **Layout & Container** | lyte-modal, lyte-popover, lyte-drawer, lyte-splitter, lyte-layout, lyte-card, lyte-gridstack, lyte-grouper |
| **Navigation** | lyte-tabs, lyte-breadcrumb, lyte-nav, lyte-navigator, lyte-step, lyte-menu, lyte-skip-to, lyte-keyboard-navigator |
| **Data Display** | lyte-table, lyte-expresstable, lyte-tree, lyte-tree-table, lyte-kanban, lyte-kanbanview, lyte-board, lyte-timeline, lyte-timeline-view, lyte-scheduler, lyte-dual-listbox, lyte-column-chooser |
| **Feedback & Overlay** | lyte-alert, lyte-banner, lyte-notice, lyte-messagebox, lyte-tooltip, lyte-hovercard, lyte-loader, lyte-progressbar, lyte-badge, lyte-tour |
| **Media** | lyte-video, lyte-audio-recorder, lyte-voicenote, lyte-image-player, lyte-carousel, lyte-colorbox, lyte-pip, lyte-avatar-navigator |
| **Visualization** | lyte-connect, lyte-counter, lyte-calculator, lyte-code-snippet, lyte-svg |
| **Interaction** | lyte-slider, lyte-multislider, lyte-circular-slider, lyte-gradient-slider, lyte-dragdrop |
| **Utility** | lyte-wormhole, lyte-accordion, lyte-button |

## Component Categories — Detailed Reference

For detailed property tables, methods, events, usage examples, and dependencies for each component category, read the appropriate reference file:

- **Form Inputs**: Read `references/form-inputs.md` — covers lyte-input, lyte-checkbox, lyte-radiobutton, lyte-dropdown, lyte-number, lyte-tag, lyte-search, lyte-autocomplete, lyte-combobox, lyte-multi-dropdown, lyte-treeselect, lyte-checkbox-group, lyte-radiobutton-group, lyte-button-group, lyte-fileupload, lyte-signature, lyte-colorpicker, lyte-emoji, lyte-rating
- **Date & Time**: Read `references/date-time.md` — covers lyte-calendar, lyte-dateselect, lyte-daterangepicker, lyte-datemultiselect, lyte-datetime-input, lyte-time-picker, lyte-clock
- **Layout & Containers**: Read `references/layout-containers.md` — covers lyte-modal, lyte-popover, lyte-drawer, lyte-splitter, lyte-layout, lyte-card, lyte-gridstack, lyte-grouper
- **Navigation**: Read `references/navigation.md` — covers lyte-tabs, lyte-breadcrumb, lyte-nav, lyte-navigator, lyte-step, lyte-menu, lyte-skip-to, lyte-keyboard-navigator
- **Data Display**: Read `references/data-display.md` — covers lyte-table, lyte-expresstable, lyte-tree, lyte-tree-table, lyte-kanban, lyte-kanbanview, lyte-board, lyte-timeline, lyte-timeline-view, lyte-scheduler, lyte-dual-listbox, lyte-column-chooser
- **Feedback & Overlay**: Read `references/feedback-overlay.md` — covers lyte-alert, lyte-banner, lyte-notice, lyte-messagebox, lyte-tooltip, lyte-hovercard, lyte-loader, lyte-progressbar, lyte-badge, lyte-tour
- **Media**: Read `references/media.md` — covers lyte-video, lyte-audio-recorder, lyte-voicenote, lyte-image-player, lyte-carousel, lyte-colorbox, lyte-pip, lyte-avatar-navigator
- **Visualization & Utility**: Read `references/visualization-utility.md` — covers lyte-connect, lyte-counter, lyte-calculator, lyte-code-snippet, lyte-svg, lyte-slider, lyte-multislider, lyte-circular-slider, lyte-gradient-slider, lyte-dragdrop, lyte-wormhole, lyte-accordion, lyte-button

## Common Usage Patterns

### Basic Component Usage

Every Lyte UI component follows this pattern:

```html
<lyte-component-name
    lt-prop-property-name="value"
    on-event-name="{{action('handlerName')}}"
>
    <!-- yield content if supported -->
</lyte-component-name>
```

### Property Naming Convention

All component properties use the `ltProp` prefix in JavaScript and `lt-prop-` prefix in HTML attributes:

| JavaScript | HTML Attribute |
|-----------|---------------|
| `ltPropShow` | `lt-prop-show` |
| `ltPropType` | `lt-prop-type` |
| `ltPropDisabled` | `lt-prop-disabled` |
| `ltPropMaxHeight` | `lt-prop-max-height` |

### Including Component Files

```html
<!-- JS -->
<script src="ui-components/components/lyte-modal.js"></script>
<!-- CSS -->
<link rel="stylesheet" href="ui-components/theme/compiledCSS/default/ltr/lyte-ui-modal.css">
```

### Common Event Patterns

Most interactive components support lifecycle callbacks:

```js
Lyte.Component.register("my-page", {
    actions: {
        // Show/Hide lifecycle (modal, popover, alert, drawer, banner)
        onBeforeShow: function() { /* return false to prevent */ },
        onShow: function() { /* after shown */ },
        onBeforeClose: function() { /* return false to prevent */ },
        onClose: function() { /* after closed */ },

        // Selection lifecycle (dropdown, checkbox, radio, tabs)
        onChange: function(value) { /* value changed */ },
        onBeforeSelect: function(item) { /* return false to prevent */ },
        onSelect: function(item) { /* item selected */ },

        // Navigation lifecycle (calendar, navigator, step)
        onNavigate: function(direction) { /* navigated */ }
    }
});
```

### Common Dependencies

Some components depend on others. Ensure dependencies are loaded first:

| Component | Dependencies |
|-----------|-------------|
| lyte-alert | lyte-button, lyte-wormhole |
| lyte-modal | lyte-wormhole |
| lyte-popover | lyte-wormhole |
| lyte-dropdown | lyte-tooltip |
| lyte-calendar | lyte-dropdown |
| lyte-input (date/time) | lyte-calendar, lyte-dropdown, lyte-wormhole |
| lyte-banner (floating) | lyte-modal |
| lyte-table | lyte-scrollbar plugin |
| lyte-button | lyte-shortcut plugin |

## Choosing the Right Component

| Need | Component |
|------|-----------|
| Text/number/password input | `lyte-input` |
| Date picker | `lyte-calendar`, `lyte-dateselect`, `lyte-input` (type=date) |
| Date range | `lyte-daterangepicker` |
| Multiple dates | `lyte-datemultiselect` |
| Time picker | `lyte-time-picker`, `lyte-input` (type=time) |
| Single select dropdown | `lyte-dropdown` |
| Multi-select dropdown | `lyte-dropdown` (type=multiple), `lyte-multi-dropdown` |
| Searchable dropdown | `lyte-dropdown` (type=search), `lyte-combobox` |
| Tree dropdown | `lyte-treeselect` |
| Autocomplete suggestions | `lyte-autocomplete` |
| Tag/token input | `lyte-tag` |
| File upload | `lyte-fileupload` |
| Checkbox | `lyte-checkbox`, `lyte-checkbox-group` |
| Radio button | `lyte-radiobutton`, `lyte-radiobutton-group` |
| Toggle switch | `lyte-checkbox` (type=switch) |
| Rating stars | `lyte-rating` |
| Color picker | `lyte-colorpicker` |
| Signature pad | `lyte-signature` |
| Emoji picker | `lyte-emoji` |
| Number stepper | `lyte-number` |
| Dialog/popup | `lyte-modal` |
| Side panel | `lyte-drawer` |
| Tooltip | `lyte-tooltip` |
| Popover | `lyte-popover` |
| Hover card | `lyte-hovercard` |
| Alert/confirm dialog | `lyte-alert` |
| Toast/notification | `lyte-messagebox` |
| Banner | `lyte-banner` |
| Loading spinner | `lyte-loader` |
| Progress bar | `lyte-progressbar` |
| Data table | `lyte-table`, `lyte-expresstable` |
| Tree view | `lyte-tree`, `lyte-tree-table` |
| Kanban board | `lyte-kanban`, `lyte-kanbanview` |
| Timeline | `lyte-timeline`, `lyte-timeline-view` |
| Calendar scheduler | `lyte-scheduler` |
| Tabs | `lyte-tabs` |
| Accordion | `lyte-accordion` |
| Breadcrumb | `lyte-breadcrumb` |
| Pagination | `lyte-navigator` |
| Step wizard | `lyte-step` |
| Menu/context menu | `lyte-menu` |
| Carousel/slider | `lyte-carousel` |
| Video player | `lyte-video` |
| Audio recorder | `lyte-audio-recorder` |
| Image gallery | `lyte-colorbox`, `lyte-image-player` |
| Drag and drop | `lyte-dragdrop` |
| Resizable grid | `lyte-gridstack` |
| Split panes | `lyte-splitter` |
| Flowchart/diagram | `lyte-connect` |
| Code display | `lyte-code-snippet` |
| Guided tour | `lyte-tour` |
| Counter animation | `lyte-counter` |
| Calculator | `lyte-calculator` |
| Range slider | `lyte-slider`, `lyte-multislider` |
| Circular slider | `lyte-circular-slider` |
| Gradient editor | `lyte-gradient-slider` |
| Picture-in-picture | `lyte-pip` |
