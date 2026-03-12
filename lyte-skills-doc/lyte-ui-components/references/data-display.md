# Data Display Components

Detailed reference for all Lyte data display components.

**Source path**: `ui-components/components/`

---

## Table of Contents

1. [lyte-table](#lyte-table)
2. [lyte-expresstable](#lyte-expresstable)
3. [lyte-tree](#lyte-tree)
4. [lyte-tree-table](#lyte-tree-table)
5. [lyte-kanban](#lyte-kanban)
6. [lyte-kanbanview](#lyte-kanbanview)
7. [lyte-board](#lyte-board)
8. [lyte-timeline](#lyte-timeline)
9. [lyte-timeline-view](#lyte-timeline-view)
10. [lyte-scheduler](#lyte-scheduler)
11. [lyte-dual-listbox](#lyte-dual-listbox)
12. [lyte-column-chooser](#lyte-column-chooser)

---

## lyte-table

Displays data in rows and columns with support for infinite scroll, column sorting, resizing, fixed columns, and sticky headers.

**File**: `lyte-table.js`  
**Dependencies**: lyte-scrollbar plugin

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropContent` | array | `[]` | Table row data |
| `ltPropHeader` | array | `[]` | Header configuration |
| `ltPropWidth` | string | `"100%"` | Table width |
| `ltPropHeight` | string | `"100%"` | Table height |
| `ltPropBorder` | boolean | `false` | Show cell borders |
| `ltPropHeaderLabelKey` | string | — | Key for header labels |
| `ltPropBodyLabelKey` | string | — | Key for body cell values |
| `ltPropResize` | object | `{vertical, horizontal}` | Enable resize |
| `ltPropFixedColumnClass` | string | — | Class for fixed columns |
| `ltPropYield` | boolean | `false` | Use yield for custom rendering |
| `ltPropScroll` | object | `{horizontal:true, vertical:true}` | Scroll config |
| `ltPropColumnSortable` | boolean | `false` | Enable column drag-sort |
| `ltPropInfiniteScroll` | boolean | — | Enable infinite scroll |
| `ltPropCellHeight` | string | — | Fixed cell height |
| `ltPropSortable` | boolean | — | Enable column sort |
| `ltPropNavigation` | boolean | — | Show navigation |

### Utilities

- `scrollTable(x, y)` — Programmatic scroll
- `setValue(row, col, value)` — Set cell value
- `toggleRows(indices)` — Toggle row visibility
- `updateCollapse(index)` — Toggle row collapse

### Usage Example

```html
<lyte-table lt-prop-content="{{tableData}}" lt-prop-header="{{columns}}"
    lt-prop-header-label-key="label" lt-prop-body-label-key="key"
    lt-prop-sortable="true" lt-prop-border="true"
    lt-prop-height="400px">
</lyte-table>
```

With yield for custom cells:
```html
<lyte-table lt-prop-yield="true" lt-prop-content="{{tableData}}">
    <template is="registerYield" yield-name="lyte-table-yield">
        <lyte-th>Name</lyte-th>
        <lyte-th>Email</lyte-th>
        <lyte-td>{{item.name}}</lyte-td>
        <lyte-td>{{item.email}}</lyte-td>
    </template>
</lyte-table>
```

---

## lyte-expresstable

Feature-rich data table with fixed columns, sticky headers, sorting, grouping, column resize, and infinite scroll. A more performant alternative to lyte-table for large datasets.

**File**: `lyte-expresstable.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Row data |
| `ltPropColumns` | array | `[]` | Column configuration |
| `ltPropFixedColumns` | number | `0` | Number of fixed (frozen) columns |
| `ltPropRowHeight` | number | — | Fixed row height for virtualization |
| `ltPropInfiniteScroll` | boolean | `false` | Enable infinite scrolling |
| `ltPropSortable` | boolean | `false` | Enable column sorting |
| `ltPropResizable` | boolean | `false` | Enable column resize |
| `ltPropStickyHeader` | boolean | `true` | Keep header visible on scroll |
| `ltPropGroupBy` | string | — | Group rows by column key |

---

## lyte-tree

Renders hierarchical data in tree view with file, hierarchy, and data structure types plus sortable drag-and-drop.

**File**: `lyte-tree.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Tree data array |
| `ltPropJsonData` | object | — | JSON object data source |
| `ltPropArrayData` | array | — | Array data source |
| `ltPropChildrenValue` | string | `"children"` | Key for child nodes |
| `ltPropStructureType` | string | `"file"` | Structure: file, hierarchy, data |
| `ltPropMaxLevel` | number | `35` | Maximum nesting depth |
| `ltPropToggleAnimation` | boolean | `true` | Animate expand/collapse |
| `ltPropSortable` | boolean | `false` | Enable drag-and-drop sorting |
| `ltPropScrollSpeed` | number | `5` | Scroll speed during drag |
| `ltPropLeafNodeClass` | string | `"lyteTreeHasNoChild"` | Leaf node CSS class |
| `ltPropWrapperOpenClass` | string | — | Class for open nodes |
| `ltPropWrapperCloseClass` | string | — | Class for closed nodes |

### Methods (Callbacks)

- `onToggle(node)` — Node toggled
- `onToggleEnd(node)` — Toggle animation complete

### Usage Example

```html
<lyte-tree lt-prop-data="{{treeData}}" lt-prop-children-value="children"
    lt-prop-structure-type="file" lt-prop-sortable="true"
    on-toggle="{{action('onNodeToggle')}}">
    <template is="registerYield" yield-name="lyte-tree-yield">
        <span>{{item.name}}</span>
    </template>
</lyte-tree>
```

Where `treeData` is:
```js
[
    { name: "src", children: [
        { name: "components", children: [
            { name: "App.js" },
            { name: "Header.js" }
        ]},
        { name: "index.js" }
    ]},
    { name: "package.json" }
]
```

---

## lyte-tree-table

Hierarchical tree table with expandable rows, drag-and-drop reordering, fixed columns, and sorting.

**File**: `lyte-tree-table.js` (also `lyte-tree-table/`)

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Tree table data |
| `ltPropColumns` | array | `[]` | Column configuration |
| `ltPropChildrenKey` | string | `"children"` | Key for children |
| `ltPropSortable` | boolean | `false` | Enable sorting |
| `ltPropDraggable` | boolean | `false` | Enable drag-and-drop |
| `ltPropFixedColumns` | number | `0` | Fixed column count |
| `ltPropExpandAll` | boolean | `false` | Expand all nodes by default |

---

## lyte-kanban

Kanban board column renderer with sortable cards and viewport loading.

**File**: `lyte-kanban.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Board data |
| `ltPropSortable` | boolean | `false` | Enable card sorting |
| `ltPropViewPort` | boolean | `false` | Lazy-load cards in viewport |

---

## lyte-kanbanview

Kanban board view with drag-and-drop card/board sorting and scroll-based viewport loading.

**File**: `lyte-kanbanview.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Kanban board data (columns with cards) |
| `ltPropSortable` | boolean | `true` | Enable card drag-and-drop |
| `ltPropBoardSortable` | boolean | `false` | Enable column reordering |
| `ltPropViewPort` | boolean | `false` | Viewport-based card loading |

### Usage Example

```html
<lyte-kanbanview lt-prop-data="{{kanbanData}}" lt-prop-sortable="true"
    lt-prop-board-sortable="true"
    on-card-drop="{{action('onCardMoved')}}">
    <template is="registerYield" yield-name="kanban-card">
        <div class="card">{{card.title}}</div>
    </template>
</lyte-kanbanview>
```

---

## lyte-board

Kanban-style board column with sortable cards, header/footer, and viewport loading.

**File**: `lyte-board.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Board column data |
| `ltPropSortable` | boolean | `false` | Enable card sorting |
| `ltPropViewPort` | boolean | `false` | Viewport loading |

---

## lyte-timeline

Simple vertical timeline layout component with left/right/alternate alignment.

**File**: `lyte-timeline.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropAlignment` | string | `"left"` | Alignment: left, right, alternate |

### Usage Example

```html
<lyte-timeline lt-prop-alignment="alternate">
    <lyte-timeline-item>
        <lyte-timeline-content>Event 1 description</lyte-timeline-content>
    </lyte-timeline-item>
    <lyte-timeline-item>
        <lyte-timeline-content>Event 2 description</lyte-timeline-content>
    </lyte-timeline-item>
</lyte-timeline>
```

---

## lyte-timeline-view

Timeline/Gantt chart view with day/week/month/quarter views, resizable event bars, grouping, and arrows.

**File**: `lyte-timeline-view.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Timeline event data |
| `ltPropView` | string | `"week"` | View: day, week, month, quarter |
| `ltPropStartDate` | string | — | View start date |
| `ltPropEndDate` | string | — | View end date |
| `ltPropGroups` | array | `[]` | Row groups |
| `ltPropResizable` | boolean | `false` | Enable event bar resize |
| `ltPropDraggable` | boolean | `false` | Enable event drag |
| `ltPropArrows` | array | `[]` | Dependency arrows between events |

---

## lyte-scheduler

Full calendar scheduler with day/week/month views, multi-user support, drag-and-drop events, and timeline.

**File**: `lyte-scheduler.js` (also `scheduler/`)

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropView` | string | `"week"` | View: day, week, month |
| `ltPropEvents` | array | `[]` | Calendar events |
| `ltPropDate` | string | — | Current date |
| `ltPropResources` | array | `[]` | Multi-user resources |
| `ltPropStartHour` | number | `0` | Day start hour |
| `ltPropEndHour` | number | `24` | Day end hour |
| `ltPropSlotDuration` | number | `30` | Time slot in minutes |
| `ltPropDraggable` | boolean | `true` | Enable event drag-and-drop |
| `ltPropResizable` | boolean | `true` | Enable event resize |

### Usage Example

```html
<lyte-scheduler lt-prop-view="week" lt-prop-events="{{events}}"
    lt-prop-date="{{currentDate}}" lt-prop-draggable="true"
    lt-prop-slot-duration="30"
    on-event-click="{{action('onEventClick')}}"
    on-event-drop="{{action('onEventDrop')}}">
</lyte-scheduler>
```

---

## lyte-dual-listbox

Dual-panel listbox with search, sortable columns, toolbar, and pinning capabilities.

**File**: `lyte-dual-listbox.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropAvailable` | array | `[]` | Available items |
| `ltPropSelected` | array | `[]` | Selected items |
| `ltPropSearch` | boolean | `false` | Enable search |
| `ltPropSortable` | boolean | `false` | Enable sort |
| `ltPropUserValue` | string | — | Display key |
| `ltPropSystemValue` | string | — | Value key |

### Usage Example

```html
<lyte-dual-listbox lt-prop-available="{{availableItems}}" lt-prop-selected="{{selectedItems}}"
    lt-prop-user-value="name" lt-prop-system-value="id"
    lt-prop-search="true" lt-prop-sortable="true"
    on-change="{{action('onDualListChange')}}">
</lyte-dual-listbox>
```

---

## lyte-column-chooser

Selects user-desired items from a list of available items with sortable checkboxes.

**File**: `lyte-column-chooser.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Column items |
| `ltPropSelected` | array | `[]` | Selected column items |
| `ltPropUserValue` | string | — | Display key |
| `ltPropSystemValue` | string | — | Value key |
| `ltPropSortable` | boolean | `false` | Enable reordering |

### Usage Example

```html
<lyte-column-chooser lt-prop-data="{{allColumns}}" lt-prop-selected="{{visibleColumns}}"
    lt-prop-user-value="label" lt-prop-system-value="key"
    lt-prop-sortable="true" on-change="{{action('onColumnsChange')}}">
</lyte-column-chooser>
```
