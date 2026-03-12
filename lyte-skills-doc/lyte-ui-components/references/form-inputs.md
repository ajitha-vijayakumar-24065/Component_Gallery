# Form Input Components

Detailed reference for all Lyte form input components.

**Source path**: `ui-components/components/`

---

## Table of Contents

1. [lyte-input](#lyte-input)
2. [lyte-checkbox](#lyte-checkbox)
3. [lyte-radiobutton](#lyte-radiobutton)
4. [lyte-dropdown](#lyte-dropdown)
5. [lyte-number](#lyte-number)
6. [lyte-tag](#lyte-tag)
7. [lyte-text](#lyte-text)
8. [lyte-search](#lyte-search)
9. [lyte-autocomplete](#lyte-autocomplete)
10. [lyte-combobox](#lyte-combobox)
11. [lyte-multi-dropdown](#lyte-multi-dropdown)
12. [lyte-treeselect](#lyte-treeselect)
13. [lyte-checkbox-group](#lyte-checkbox-group)
14. [lyte-radiobutton-group](#lyte-radiobutton-group)
15. [lyte-button-group](#lyte-button-group)
16. [lyte-fileupload](#lyte-fileupload)
17. [lyte-signature](#lyte-signature)
18. [lyte-colorpicker](#lyte-colorpicker)
19. [lyte-emoji](#lyte-emoji)
20. [lyte-rating](#lyte-rating)

---

## lyte-input

Multi-type input component supporting text, password, number, textarea, date, datetime, and time with built-in validation.

**File**: `lyte-input.js`  
**Dependencies**: lyte-calendar (for date/datetime), lyte-dropdown (for time/datetime), lyte-wormhole

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"text"` | Input type: text, password, number, textarea, date, datetime, time |
| `ltPropValue` | string | `""` | Current input value |
| `ltPropPlaceholder` | string | `""` | Placeholder text |
| `ltPropDisabled` | boolean | `false` | Disable the input |
| `ltPropReadonly` | boolean | `false` | Make input read-only |
| `ltPropRequired` | boolean | `false` | Mark as required |
| `ltPropMaxlength` | number | — | Maximum character length |
| `ltPropMinlength` | number | — | Minimum character length |
| `ltPropPattern` | string | — | Regex validation pattern |
| `ltPropAutofocus` | boolean | `false` | Auto-focus on render |
| `ltPropAppearance` | string | `"box"` | Visual style: box, underline, flat |
| `ltPropLabel` | string | — | Input label text |
| `ltPropErrorMessage` | string | — | Validation error message |
| `ltPropFormat` | string | `"MM/DD/YYYY"` | Date format (for date/datetime types) |

### Usage Example

```html
<!-- Text input -->
<lyte-input lt-prop-type="text" lt-prop-value="{{userValue}}" lt-prop-placeholder="Enter name"></lyte-input>

<!-- Date input -->
<lyte-input lt-prop-type="date" lt-prop-value="{{dateValue}}" lt-prop-format="DD/MM/YYYY"></lyte-input>

<!-- Textarea -->
<lyte-input lt-prop-type="textarea" lt-prop-value="{{textValue}}" lt-prop-rows="5"></lyte-input>
```

### Methods/Utilities

- `focus()` — Focus the input
- `blur()` — Remove focus
- `click()` — Programmatic click
- `select()` — Select input content

---

## lyte-checkbox

Checkbox with multiple visual types (default, primary, switch, slider) and full lifecycle events.

**File**: `lyte-checkbox.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"default"` | Visual type: default, primary, secondary, switch, slider |
| `ltPropChecked` | boolean | `false` | Checked state |
| `ltPropDisabled` | boolean | `false` | Disable checkbox |
| `ltPropReadonly` | boolean | `false` | Read-only mode |
| `ltPropLabel` | string | — | Label text |
| `ltPropName` | string | — | Form field name |
| `ltPropValue` | string | — | Form value |
| `ltPropYield` | boolean | `false` | Use custom content via yield |

### Methods (Callbacks)

- `onBeforeChecked` — Before checking (return false to prevent)
- `onChecked` — After checked
- `onBeforeUnchecked` — Before unchecking
- `onUnchecked` — After unchecked
- `onChanged` — After any change

### Usage Example

```html
<lyte-checkbox lt-prop-checked="{{isChecked}}" lt-prop-label="Accept terms"
    on-checked="{{action('handleChecked')}}">
</lyte-checkbox>

<!-- Toggle switch -->
<lyte-checkbox lt-prop-type="switch" lt-prop-checked="{{isActive}}"
    lt-prop-label="Enable notifications">
</lyte-checkbox>
```

---

## lyte-radiobutton

Radio button with multiple visual types and lifecycle events.

**File**: `lyte-radiobutton.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"default"` | Visual type: default, primary, secondary, switch, slider |
| `ltPropChecked` | boolean | `false` | Checked state |
| `ltPropDisabled` | boolean | `false` | Disable radio button |
| `ltPropName` | string | — | Group name (same name = group) |
| `ltPropLabel` | string | — | Label text |
| `ltPropValue` | string | — | Form value |
| `ltPropYield` | boolean | `false` | Use custom yield content |

### Methods (Callbacks)

- `onBeforeChecked`, `onChecked`, `onBeforeUnchecked`, `onUnchecked`, `onChanged`

### Usage Example

```html
<lyte-radiobutton lt-prop-name="color" lt-prop-value="red" lt-prop-label="Red"
    lt-prop-checked="{{selectedColor === 'red'}}">
</lyte-radiobutton>
<lyte-radiobutton lt-prop-name="color" lt-prop-value="blue" lt-prop-label="Blue">
</lyte-radiobutton>
```

---

## lyte-dropdown

Dropdown selector supporting single select, multi-select, searchable, and hover modes.

**File**: `lyte-dropdown.js`  
**Dependencies**: lyte-tooltip

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"default"` | Type: default, multiple, search, multisearch |
| `ltPropOptions` | array | `[]` | Options array |
| `ltPropSelected` | string | — | Selected value |
| `ltPropUserValue` | string | — | Display key in options |
| `ltPropSystemValue` | string | — | Value key in options |
| `ltPropPlaceholder` | string | — | Placeholder text |
| `ltPropDisabled` | boolean | `false` | Disable dropdown |
| `ltPropHover` | boolean | `false` | Open on hover |
| `ltPropPosition` | string | `"down"` | Dropdown position |
| `ltPropFreeze` | boolean | `true` | Freeze background when open |
| `ltPropIsOpen` | boolean | `false` | Open state |
| `ltPropNoResult` | string | — | "No results" text |
| `ltPropMaxCount` | number | `0` | Max visible options (0 = all) |
| `ltPropSelectedList` | array | — | Multi-select selected list |
| `ltPropCallout` | boolean | `false` | Show callout arrow |

### Methods (Callbacks)

- `onShow`, `onBeforeShow`, `onHide`, `onBeforeHide`
- `onChange`, `beforeSelect`, `onOptionSelected`
- `onAdd`, `onBeforeAdd`, `onRemove`, `onBeforeRemove`

### Utilities

- `toggle()` — Toggle dropdown open/close
- `open()` — Open dropdown
- `close()` — Close dropdown
- `resetPosition()` — Recalculate position

### Usage Example

```html
<lyte-dropdown lt-prop-options="{{options}}" lt-prop-selected="{{selected}}"
    lt-prop-user-value="name" lt-prop-system-value="id"
    lt-prop-placeholder="Select an item"
    on-change="{{action('handleChange')}}">
    <template is="registerYield" yield-name="lyte-dropdown-option">
        <lyte-drop-option>{{item.name}}</lyte-drop-option>
    </template>
</lyte-dropdown>
```

---

## lyte-number

Number input with step controls, min/max validation, decimal support, and unit suffix.

**File**: `lyte-number.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropValue` | string | — | Current value |
| `ltPropMin` | number | — | Minimum value |
| `ltPropMax` | number | — | Maximum value |
| `ltPropStep` | number | `1` | Step increment |
| `ltPropDisabled` | boolean | `false` | Disable input |
| `ltPropDecimalDigits` | number | — | Decimal precision |
| `ltPropUnit` | string | — | Unit suffix text |
| `ltPropPrecision` | number | — | Display precision |

### Usage Example

```html
<lyte-number lt-prop-value="{{quantity}}" lt-prop-min="0" lt-prop-max="100"
    lt-prop-step="1" lt-prop-unit="items">
</lyte-number>
```

---

## lyte-tag

Tag/token input with delimiter-based tokenization, dropdown suggestions, add new items, and duplicate prevention.

**File**: `lyte-tag.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropValue` | array | `[]` | Current tags array |
| `ltPropOptions` | array | `[]` | Suggestion options |
| `ltPropDelimiter` | string | `","` | Token delimiter |
| `ltPropMaxCount` | number | — | Maximum number of tags |
| `ltPropDuplicate` | boolean | `false` | Allow duplicate tags |
| `ltPropDisabled` | boolean | `false` | Disable tag input |
| `ltPropPlaceholder` | string | — | Placeholder text |
| `ltPropAddNew` | boolean | `false` | Allow adding new items not in options |

### Usage Example

```html
<lyte-tag lt-prop-value="{{tags}}" lt-prop-options="{{tagSuggestions}}"
    lt-prop-placeholder="Add tags..." lt-prop-add-new="true"
    on-add="{{action('onTagAdd')}}" on-remove="{{action('onTagRemove')}}">
</lyte-tag>
```

---

## lyte-text

Text display component that shows a tooltip when content overflows with ellipsis.

**File**: `lyte-text.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropContent` | string | — | Text content to display |
| `ltPropTooltip` | boolean | `true` | Show tooltip on overflow |

---

## lyte-search

Searches and filters elements from existing rendered DOM with configurable query selectors.

**File**: `lyte-search.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropQuery` | string | — | CSS selector for searchable elements |
| `ltPropScope` | string | — | Container scope |
| `ltPropValue` | string | — | Search query value |

---

## lyte-autocomplete

Shows and searches a list of suggestions for a given input value with dropdown presentation.

**File**: `lyte-autocomplete.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropOptions` | array | `[]` | Suggestion options |
| `ltPropValue` | string | — | Current input value |
| `ltPropUserValue` | string | — | Display key |
| `ltPropSystemValue` | string | — | Value key |
| `ltPropMinCharacter` | number | `1` | Min chars before showing suggestions |

---

## lyte-combobox

Combobox dropdown with search filtering using boxSearch or buttonSearch types.

**File**: `lyte-combobox.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"boxSearch"` | Type: boxSearch, buttonSearch |
| `ltPropOptions` | array | `[]` | Options |
| `ltPropSelected` | string | — | Selected value |
| `ltPropUserValue` | string | — | Display key |
| `ltPropSystemValue` | string | — | Value key |

---

## lyte-multi-dropdown

Multiple selection dropdown with checkbox or tag display and hovercard overflow.

**File**: `lyte-multi-dropdown.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropOptions` | array | `[]` | Options array |
| `ltPropSelected` | array | `[]` | Selected values |
| `ltPropUserValue` | string | — | Display key |
| `ltPropSystemValue` | string | — | Value key |
| `ltPropType` | string | — | Display type |

---

## lyte-treeselect

Tree-structured dropdown selector with single/multiple selection, checkboxes, and search.

**File**: `lyte-treeselect.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Tree data |
| `ltPropSelected` | string/array | — | Selected value(s) |
| `ltPropMultiple` | boolean | `false` | Enable multi-select |
| `ltPropSearch` | boolean | `false` | Enable search |
| `ltPropChildrenKey` | string | `"children"` | Key for child nodes |
| `ltPropLabelKey` | string | — | Key for display label |
| `ltPropValueKey` | string | — | Key for value |

---

## lyte-checkbox-group

Renders a group of checkboxes from an options array with selection management.

**File**: `lyte-checkbox-group.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropOptions` | array | `[]` | Checkbox options |
| `ltPropSelected` | array | `[]` | Selected values |
| `ltPropName` | string | — | Group name |
| `ltPropDisabledList` | array | `[]` | Disabled option values |

---

## lyte-radiobutton-group

Group of radio buttons from an options array with alignment and disabled list support.

**File**: `lyte-radiobutton-group.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropOptions` | array | `[]` | Radio options |
| `ltPropSelected` | string | — | Selected value |
| `ltPropName` | string | — | Group name |
| `ltPropAlignment` | string | `"horizontal"` | Layout: horizontal, vertical |
| `ltPropDisabledList` | array | `[]` | Disabled option values |

---

## lyte-button-group

Renders a group of buttons with checkbox or radiobutton selection behavior.

**File**: `lyte-button-group.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"checkbox"` | Selection type: checkbox, radiobutton |
| `ltPropOptions` | array | `[]` | Button options |
| `ltPropSelected` | string/array | — | Selected value(s) |

---

## lyte-fileupload

File upload component with drag-and-drop, preview thumbnails, progress bar, and chunked upload support.

**File**: `lyte-fileupload.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropUrl` | string | — | Upload endpoint URL |
| `ltPropMultiple` | boolean | `false` | Allow multiple files |
| `ltPropAccept` | string | — | Accepted file types |
| `ltPropMaxSize` | number | — | Max file size in bytes |
| `ltPropDragDrop` | boolean | `false` | Enable drag-and-drop |
| `ltPropPreview` | boolean | `false` | Show file previews |
| `ltPropChunk` | boolean | `false` | Enable chunked upload |
| `ltPropChunkSize` | number | — | Chunk size in bytes |
| `ltPropAutoUpload` | boolean | `true` | Auto-upload on select |

---

## lyte-signature

Canvas-based handwritten signature component with undo/redo, erase mode, and image download.

**File**: `lyte-signature.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropWidth` | string | — | Canvas width |
| `ltPropHeight` | string | — | Canvas height |
| `ltPropStrokeColor` | string | `"#000"` | Stroke color |
| `ltPropStrokeWidth` | number | `2` | Stroke width |
| `ltPropBackgroundColor` | string | `"#fff"` | Background color |

### Utilities

- `undo()`, `redo()`, `clear()`, `download(format)`

---

## lyte-colorpicker

Advanced color picker with palette, HEX/RGB/HSV/CMYK inputs, and opacity control.

**File**: `lyte-colorpicker.js` (also `colorpicker/lyte-colorpicker.js`)

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropValue` | string | — | Color value (hex) |
| `ltPropFormat` | string | `"hex"` | Output format: hex, rgb, hsl |
| `ltPropOpacity` | boolean | `false` | Enable opacity slider |
| `ltPropPalette` | array | `[]` | Preset color palette |

---

## lyte-emoji

Emoji picker with categorized groups, search, and tooltip support.

**File**: `lyte-emoji.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropSearch` | boolean | `true` | Enable search |
| `ltPropRecent` | boolean | `true` | Show recent emojis |
| `ltPropTooltip` | boolean | `true` | Show tooltip on hover |

---

## lyte-rating

Star/heart/smiley rating component with half-increment, precision, SVG icon types, and hover effects.

**File**: `lyte-rating.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropValue` | number | `0` | Current rating value |
| `ltPropMax` | number | `5` | Maximum rating |
| `ltPropType` | string | `"star"` | Icon type: star, heart, smiley |
| `ltPropHalf` | boolean | `false` | Allow half-increment |
| `ltPropDisabled` | boolean | `false` | Disable rating |
| `ltPropReadonly` | boolean | `false` | Read-only mode |
| `ltPropPrecision` | number | — | Rating precision |
| `ltPropSize` | string | — | Icon size |
| `ltPropFillColor` | string | — | Fill color |
| `ltPropEmptyColor` | string | — | Empty icon color |

### Usage Example

```html
<lyte-rating lt-prop-value="{{rating}}" lt-prop-max="5" lt-prop-half="true"
    on-change="{{action('onRatingChange')}}">
</lyte-rating>
```
