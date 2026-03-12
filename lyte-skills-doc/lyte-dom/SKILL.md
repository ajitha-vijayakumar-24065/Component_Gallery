---
name: lyte-dom
description: How to use lyte-dom ($L) — Lyte's lightweight jQuery-like DOM manipulation library. Covers the $L() constructor for CSS query selection, DOM traversal (.closest, .find, .parent, .siblings, .children, .next, .prev, .parents, .parentsUntil, .nextUntil, .prevUntil), attribute and class manipulation (.attr, .prop, .addClass, .removeClass, .toggleClass, .hasClass, .css, .val, .text, .empty), dimensions and positioning (.height, .width, .offset, .position, .scrollTop, .scrollLeft, .innerHeight, .outerWidth), event handling (.on, .off, .one, .trigger, .click, .change, .keydown, .ready, event delegation), AJAX requests ($L.ajax, $L.get, $L.post, $L.getJSON, $L.getScript, lXHR promise-like API), utility functions ($L.each, $L.map, $L.grep, $L.merge, $L.extend, $L.search, $L.debounce, $L.parseHTML, $L.parseXML), FastDOM batching ($L.fastdom.measure, $L.fastdom.mutate), data storage ($L.data, .data), and chaining. Use this skill whenever the user asks about DOM manipulation in Lyte, selecting elements, traversing the DOM, handling events, making AJAX calls, class/attribute/CSS changes, or anything involving $L — even if they just say "select an element", "add a click handler", "make an API call", or "traverse the DOM" in a Lyte project context.
---

# Lyte DOM ($L)

Lyte-dom is an extremely lightweight (~24kb total) modular JavaScript library providing jQuery-like utilities for DOM traversal, event handling, and AJAX requests. It uses `$L` as its global namespace.

## Module Structure

| Module | File | Size | Required | Description |
|--------|------|------|----------|-------------|
| **Core (Utils)** | `lyte-dom-utils.js` | ~6kb | Mandatory | Constructor, query selection, iteration, data, fastdom |
| **Traversal** | `lyte-dom-traversal.js` | ~6kb | Optional | DOM traversal, attributes, classes, CSS, dimensions |
| **Events** | `lyte-dom-events.js` | ~6kb | Optional | Event binding, delegation, synthetic events |
| **AJAX** | `lyte-dom-ajax.js` | ~6kb | Optional | HTTP requests, global AJAX events |
| **Bundle** | `lyte-dom.js` | ~24kb | — | All modules in one file |

### File Paths

```
lyte-dom/lyte-dom.js                    # Full bundle
lyte-dom/lyte-dom.min.js                # Minified bundle
lyte-dom/modules/lyte-dom-utils.js      # Core module
lyte-dom/modules/lyte-dom-traversal.js  # Traversal module
lyte-dom/modules/lyte-dom-events.js     # Events module
lyte-dom/modules/lyte-dom-ajax.js       # AJAX module
```

## Quick Reference — All Capabilities

| Category | Key Methods |
|----------|-------------|
| **Selection** | `$L(selector)`, `$L('#id')`, `$L('.class')`, `$L(':visible')`, `$L(':checked')` |
| **Traversal** | `.find()`, `.closest()`, `.parent()`, `.parents()`, `.parentsUntil()`, `.children()`, `.siblings()`, `.next()`, `.nextAll()`, `.nextUntil()`, `.prev()`, `.prevAll()`, `.prevUntil()`, `.contents()`, `.offsetParent()` |
| **Filtering** | `.filter()`, `.not()`, `.is()`, `.has()`, `.eq()`, `.first()`, `.last()`, `.add()`, `.addBack()` |
| **Attributes** | `.attr()`, `.prop()`, `.removeAttr()`, `.removeProp()`, `.val()`, `.text()`, `.data()`, `.removeData()` |
| **Classes** | `.addClass()`, `.removeClass()`, `.toggleClass()`, `.hasClass()` |
| **CSS** | `.css()`, `.height()`, `.width()`, `.innerHeight()`, `.innerWidth()`, `.outerHeight()`, `.outerWidth()` |
| **Position** | `.offset()`, `.position()`, `.scrollTop()`, `.scrollLeft()` |
| **Events** | `.on()`, `.off()`, `.one()`, `.trigger()`, `.triggerHandler()`, `.ready()`, `.click()`, `.change()`, `.keydown()`, `.submit()`, etc. |
| **AJAX** | `$L.ajax()`, `$L.get()`, `$L.post()`, `$L.getJSON()`, `$L.getScript()` |
| **Utilities** | `$L.each()`, `$L.map()`, `$L.grep()`, `$L.merge()`, `$L.extend()`, `$L.search()`, `$L.debounce()`, `$L.parseHTML()`, `$L.parseXML()` |
| **FastDOM** | `$L.fastdom.measure()`, `$L.fastdom.mutate()`, `$L.fastdom.clear()` |
| **Data** | `$L.data()`, `$L.removeData()`, `$L.hasData()`, `.data()`, `.removeData()` |

## Module-Level Detailed References

For detailed API tables, parameters, return values, and usage examples for each module, read the appropriate reference file:

- **Core (Utils)**: Read `references/core-utils.md` — covers $L() constructor, query selection, iteration ($L.each, $L.map, $L.grep), object utilities ($L.extend, $L.merge, $L.isPlainObject), parsing ($L.parseHTML, $L.parseXML), $L.search(), $L.fastdom, data storage, and collection methods
- **Traversal & DOM**: Read `references/traversal-dom.md` — covers DOM traversal, attribute/property manipulation, class manipulation, CSS get/set, dimensions, positioning, scroll, and .val()
- **Events**: Read `references/events.md` — covers .on(), .off(), .one(), event delegation, .trigger(), $L.Event, $L.debounce(), event shortcuts, and event object properties
- **AJAX**: Read `references/ajax.md` — covers $L.ajax(), $L.get(), $L.post(), $L.getJSON(), $L.getScript(), AJAX options, lXHR object, and global AJAX events

## Common Usage Patterns

### Selecting and Chaining

```js
// CSS selectors work like jQuery
$L('.my-class');                    // by class
$L('#my-id');                       // by ID
$L('input[type="checkbox"]:checked'); // complex selectors
$L(':visible');                     // custom pseudo-selector
$L('div > span');                   // child combinator

// Chaining multiple operations
$L('input[type="checkbox"]:checked')
    .closest('lyte-checkbox')
    .nextUntil('lyte-checkbox')
    .addClass('highlighted');
```

### Event Handling with Delegation

```js
// Direct binding
$L('#save-btn').on('click', function(e) {
    console.log('Clicked!');
});

// Event delegation (for dynamic elements)
$L('#list-container').on('click', '.list-item', function(e) {
    var item = $L(this);
    item.toggleClass('selected');
});

// One-time handler
$L('#banner').one('click', '.dismiss', function() {
    $L(this).closest('.banner').remove();
});
```

### AJAX Requests

```js
// GET request
$L.ajax({
    url: '/api/users',
    type: 'GET',
    dataType: 'json',
    success: function(data) {
        console.log(data);
    },
    error: function(lXHR, status, error) {
        console.error(error);
    }
});

// Shorthand with promise-like chaining
$L.getJSON('/api/users').done(function(data) {
    // handle success
}).fail(function(lXHR) {
    // handle error
}).always(function() {
    // always runs
});

// POST data
$L.post('/api/users', { name: 'John', email: 'john@example.com' })
    .done(function(res) { console.log('Created:', res); });
```

### FastDOM for Performance

```js
// Batch reads and writes to avoid layout thrashing
$L.fastdom.measure(function() {
    var height = $L('#container').height();
    
    $L.fastdom.mutate(function() {
        $L('#sidebar').css('height', height + 'px');
    });
});
```

### DOM Manipulation

```js
// Attributes and classes
$L('.card').addClass('active highlighted');
$L('.card').removeClass('hidden');
$L('.card').toggleClass('expanded');
$L('.card').attr('data-id', '123');
$L('.card').css({ 'background': '#fff', 'border': '1px solid #ccc' });

// Traversal
var parent = $L('.item').closest('.container');
var siblings = $L('.active').siblings('.item');
var nextItems = $L('.current').nextUntil('.separator');

// Values and text
var inputVal = $L('#email').val();
$L('#email').val('new@example.com');
var content = $L('#title').text();
```

### Deep Search with $L.search()

```js
// Search array of objects
var results = $L.search(users, 'name', 'john', 'includes', {
    caseSensitive: false,
    trim: true
});

// Recursive search in nested data
var found = $L.search(treeData, 'label', 'Settings', 'equals', {
    recursive: true,
    children: 'items'
});
```
