# Date & Time Components

Detailed reference for all Lyte date and time components.

**Source path**: `ui-components/components/`

---

## Table of Contents

1. [lyte-calendar](#lyte-calendar)
2. [lyte-dateselect](#lyte-dateselect)
3. [lyte-daterangepicker](#lyte-daterangepicker)
4. [lyte-datemultiselect](#lyte-datemultiselect)
5. [lyte-datetime-input](#lyte-datetime-input)
6. [lyte-time-picker](#lyte-time-picker)
7. [lyte-clock](#lyte-clock)

---

## lyte-calendar

Renders a calendar with date, month, decade drill-down views, date selection, week numbers, disabled dates, and navigation.

**File**: `lyte-calendar.js`  
**Dependencies**: lyte-dropdown

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropCurrentDate` | string | — | Currently displayed/selected date |
| `ltPropFormat` | string | `"MM/DD/YYYY"` | Date format string |
| `ltPropMonthHeaderFormat` | string | `"MMMM YYYY"` | Month header display format |
| `ltPropStartDate` | string | — | Selectable range start |
| `ltPropEndDate` | string | — | Selectable range end |
| `ltPropMinDate` | string | — | Minimum selectable date |
| `ltPropMaxDate` | string | — | Maximum selectable date |
| `ltPropStartYear` | number | `1900` | Earliest year in year dropdown |
| `ltPropEndYear` | number | `2100` | Latest year in year dropdown |
| `ltPropHeaderType` | string | `"dropdown"` | Header navigation: dropdown, drilldown, picklist |
| `ltPropSelectionType` | string | `"date"` | Selection type: date, week, month, year |
| `ltPropWeekNumber` | boolean | `false` | Show week numbers |
| `ltPropDisabledDates` | array | `[]` | Dates to disable |
| `ltPropMultiple` | boolean | `false` | Allow multiple date selection |
| `ltPropShowToday` | boolean | `false` | Highlight today |
| `ltPropWeekends` | array | — | Weekend day numbers |
| `ltPropHolidays` | array | — | Holiday dates |
| `ltPropYear` | boolean | `false` | Show year picker |

### Methods (Callbacks)

- `onDateSelected(date)` — Date selected
- `onNavigate(direction)` — Calendar navigated
- `onViewChange(view)` — View changed (date/month/year)

### Utilities

- `revertToToday()` — Navigate to today
- `revertToSelected()` — Navigate to selected date

### Usage Example

```html
<lyte-calendar 
    lt-prop-current-date="{{selectedDate}}" 
    lt-prop-format="DD/MM/YYYY"
    lt-prop-min-date="01/01/2024" 
    lt-prop-max-date="12/31/2026"
    lt-prop-header-type="drilldown"
    lt-prop-show-today="true"
    on-date-selected="{{action('onDatePicked')}}">
</lyte-calendar>
```

---

## lyte-dateselect

Date selection dropdown with "specific date", "custom range", "before", and "after" options.

**File**: `lyte-dateselect.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropOptions` | array | `[]` | Selection options (e.g., today, yesterday, last 7 days) |
| `ltPropSelected` | string | — | Selected option |
| `ltPropFormat` | string | `"MM/DD/YYYY"` | Date format |
| `ltPropValue` | object | — | Date value(s) |
| `ltPropPlaceholder` | string | — | Placeholder text |

### Usage Example

```html
<lyte-dateselect 
    lt-prop-options="{{dateOptions}}" 
    lt-prop-selected="{{selectedOption}}"
    lt-prop-format="DD/MM/YYYY"
    on-change="{{action('onDateSelectChange')}}">
</lyte-dateselect>
```

---

## lyte-daterangepicker

Dual-calendar date range picker with continuous and separate selection types.

**File**: `lyte-daterangepicker.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropStartDate` | string | — | Range start date |
| `ltPropEndDate` | string | — | Range end date |
| `ltPropFormat` | string | `"MM/DD/YYYY"` | Date format |
| `ltPropMinDate` | string | — | Minimum selectable date |
| `ltPropMaxDate` | string | — | Maximum selectable date |
| `ltPropType` | string | `"continuous"` | Type: continuous, separate |
| `ltPropDisabledDates` | array | `[]` | Dates to disable |

### Usage Example

```html
<lyte-daterangepicker 
    lt-prop-start-date="{{rangeStart}}" 
    lt-prop-end-date="{{rangeEnd}}"
    lt-prop-format="DD/MM/YYYY"
    lt-prop-min-date="01/01/2025"
    on-change="{{action('onRangeChange')}}">
</lyte-daterangepicker>
```

---

## lyte-datemultiselect

Calendar-based multi-date selection component with inline and popup modes.

**File**: `lyte-datemultiselect.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropDates` | array | `[]` | Selected dates |
| `ltPropFormat` | string | `"MM/DD/YYYY"` | Date format |
| `ltPropInline` | boolean | `false` | Inline mode (vs popup) |
| `ltPropMinDate` | string | — | Minimum date |
| `ltPropMaxDate` | string | — | Maximum date |

---

## lyte-datetime-input

Date and time input field with calendar popup and time dropdown.

**File**: `lyte-datetime-input.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropValue` | string | — | Current datetime value |
| `ltPropFormat` | string | `"MM/DD/YYYY HH:mm"` | DateTime format |
| `ltPropMinDate` | string | — | Minimum date |
| `ltPropMaxDate` | string | — | Maximum date |
| `ltPropDisabled` | boolean | `false` | Disable input |
| `ltPropPlaceholder` | string | — | Placeholder text |

---

## lyte-time-picker

Time picker with scrollable dropdown list, counter buttons, interval configuration, and validation.

**File**: `lyte-time-picker.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropValue` | string | — | Current time value |
| `ltPropFormat` | string | `"HH:mm"` | Time format (12h/24h) |
| `ltPropInterval` | number | `30` | Time interval in minutes |
| `ltPropMinTime` | string | — | Minimum time |
| `ltPropMaxTime` | string | — | Maximum time |
| `ltPropDisabled` | boolean | `false` | Disable picker |

### Usage Example

```html
<lyte-time-picker 
    lt-prop-value="{{selectedTime}}" 
    lt-prop-format="hh:mm A"
    lt-prop-interval="15"
    lt-prop-min-time="09:00"
    lt-prop-max-time="18:00"
    on-change="{{action('onTimeChange')}}">
</lyte-time-picker>
```

---

## lyte-clock

Clock component supporting digital/analog display with watch, timer, and stopwatch modes.

**File**: `lyte-clock.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropType` | string | `"watch"` | Mode: watch, timer, stopwatch |
| `ltPropDisplay` | string | `"digital"` | Display: digital, analog |
| `ltPropFormat` | string | `"HH:mm:ss"` | Time format |
| `ltPropValue` | number | — | Timer value (seconds) |

### Usage Example

```html
<!-- Analog watch -->
<lyte-clock lt-prop-type="watch" lt-prop-display="analog"></lyte-clock>

<!-- Countdown timer -->
<lyte-clock lt-prop-type="timer" lt-prop-value="300" 
    on-complete="{{action('timerDone')}}">
</lyte-clock>
```
