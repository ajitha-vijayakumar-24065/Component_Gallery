# Core Utils Module — `lyte-dom-utils.js`

The core utils module is mandatory and provides the `$L()` constructor, collection methods, utility functions, FastDOM integration, and data storage. All other modules depend on this.

**Source**: `lyte-dom/modules/lyte-dom-utils.js` (~1738 lines, ~6KB minified)

---

## $L() Constructor

```js
$L(selector);         // CSS selector string — returns $L collection
$L(element);          // Single DOM element — wraps in $L collection
$L(elementArray);     // Array of elements — wraps all in $L collection
$L(htmlString);       // String starting with '<' — parses HTML and wraps
```

### Return Value

A `$L` collection object (array-like) with:
- Numeric indices for each matched element
- `.length` property
- All $L instance methods available via prototype

### Custom Pseudo-Selectors

| Selector | Description |
|----------|-------------|
| `:visible` | Matches elements that are visible (not `display:none`, not `visibility:hidden`, has dimensions) |
| `:checked` | Matches checked checkboxes/radios (native CSS also supports this) |

```js
$L(':visible');                    // All visible elements
$L('input:checked');               // All checked inputs
$L('.panel:visible');              // Visible panels
```

---

## Collection / Instance Methods

### `.toArray()`

Converts the $L collection to a plain JavaScript `Array`.

```js
var arr = $L('li').toArray();  // [<li>, <li>, <li>]
```

### `.get(index)`

| Parameter | Type | Description |
|-----------|------|-------------|
| `index` | `Number` (optional) | Zero-based index. Negative counts from end. Omit to get all as array. |

```js
$L('li').get(0);    // First element (raw DOM node)
$L('li').get(-1);   // Last element
$L('li').get();     // All elements as array
```

### `.eq(index)`

Returns a new $L collection containing only the element at `index` (0-based).

```js
$L('li').eq(0);     // $L collection with first <li>
$L('li').eq(-1);    // $L collection with last <li>
```

### `.first()` / `.last()`

Shorthand for `.eq(0)` and `.eq(-1)`.

### `.add(selector)`

Returns a new $L collection by adding matched elements to the current set.

```js
$L('.classA').add('.classB');    // Combines both sets
$L('.classA').add(element);     // Adds a DOM element
```

### `.addBack()`

Adds the previous set of elements on the stack back to the current set (used after `.find()`, `.filter()`, etc.).

### `.filter(selector | function)`

Returns a new $L collection with elements matching the selector or function.

```js
$L('li').filter('.active');         // Only .active items
$L('li').filter(function(i, el) {
    return $L(el).data('priority') > 5;
});
```

### `.not(selector | function)`

Opposite of `.filter()` — removes matching elements from the collection.

### `.is(selector)`

Returns `true` if at least one element matches the selector.

```js
if ($L('#myEl').is(':visible')) { ... }
if ($L('input').is('[required]')) { ... }
```

### `.has(selector)`

Returns elements that have a descendant matching `selector`.

```js
$L('div').has('span.icon');  // Only divs that contain span.icon
```

### `.find(selector)`

Searches descendants of each element in the collection.

```js
$L('#container').find('.item');  // All .item descendants of #container
```

### `.each(callback)`

Iterates over the collection. `callback(index, element)`.

```js
$L('li').each(function(i, el) {
    console.log(i, el.textContent);
});
```

Return `false` from callback to break early.

### `.text()`

Get combined text content of all elements, or set text.

```js
var t = $L('#title').text();     // Get
$L('#title').text('New Title');  // Set
```

### `.empty()`

Removes all child nodes from each element.

```js
$L('#container').empty();
```

---

## Data Storage

### Instance Methods

| Method | Description |
|--------|-------------|
| `.data(key)` | Get data value for key on first element |
| `.data(key, value)` | Set data value for key on all elements |
| `.data()` | Get all data as object from first element |
| `.removeData(key)` | Remove data for key from all elements |

### Static Methods

| Method | Description |
|--------|-------------|
| `$L.data(element, key, value)` | Set data on a raw DOM element |
| `$L.data(element, key)` | Get data from a raw DOM element |
| `$L.removeData(element, key)` | Remove data from a raw DOM element |
| `$L.hasData(element)` | Returns `true` if element has any stored data |

```js
// Instance usage
$L('#card').data('userId', 42);
var id = $L('#card').data('userId');       // 42
$L('#card').removeData('userId');

// Static usage
var el = document.getElementById('card');
$L.data(el, 'userId', 42);
$L.data(el, 'userId');          // 42
$L.hasData(el);                 // true
$L.removeData(el, 'userId');
```

Data is stored on an internal expando property, not on DOM attributes. The `$L.expando` string is a unique key like `"lytedom" + timestamp`.

---

## Static Utility Methods

### $L.each(collection, callback)

Iterates over arrays or objects. Works on plain arrays, array-like objects, and plain objects.

```js
$L.each([1, 2, 3], function(index, value) {
    console.log(index, value);
});

$L.each({ a: 1, b: 2 }, function(key, value) {
    console.log(key, value);
});
```

### $L.map(collection, callback)

Maps array or object values. Returns a flat array.

```js
var doubled = $L.map([1, 2, 3], function(val, i) {
    return val * 2;
});
// [2, 4, 6]
```

### $L.grep(array, callback, invert)

Filters array elements. If `invert` is true, returns elements that do NOT match.

```js
var evens = $L.grep([1, 2, 3, 4], function(val) {
    return val % 2 === 0;
});
// [2, 4]
```

### $L.merge(first, second)

Merges second array into first (modifies first in place). Works with array-like objects.

```js
var a = [1, 2];
$L.merge(a, [3, 4]);  // a is now [1, 2, 3, 4]
```

### $L.extend([deep], target, ...sources)

Copies properties from sources to target. If first argument is `true`, performs deep merge.

```js
var result = $L.extend({ a: 1 }, { b: 2 });         // { a: 1, b: 2 }
var deep = $L.extend(true, {}, { nested: { x: 1 } }); // Deep copy
```

### $L.search(data, key, value, matchType, options)

Powerful search utility for arrays of objects with recursive support.

| Parameter | Type | Description |
|-----------|------|-------------|
| `data` | `Array` | Array of objects to search |
| `key` | `String` | Property name to search |
| `value` | `String` | Value to match |
| `matchType` | `String` | `"equals"`, `"includes"`, `"startsWith"`, `"endsWith"`, `"regex"` |
| `options` | `Object` | Optional config: `caseSensitive`, `trim`, `recursive`, `children`, `result` |

```js
// Simple array search
$L.search(users, 'name', 'john', 'includes', { caseSensitive: false });

// Recursive search in tree data
$L.search(treeData, 'label', 'Admin', 'equals', {
    recursive: true,
    children: 'subItems',
    result: []
});
```

**Options**:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `caseSensitive` | Boolean | `true` | Case-sensitive matching |
| `trim` | Boolean | `false` | Trim whitespace before matching |
| `recursive` | Boolean | `false` | Search nested children arrays |
| `children` | String | `"children"` | Property name for child arrays |
| `result` | Array | — | Array to collect matches into |

### $L.parseHTML(htmlString)

Parses an HTML string and returns an array of DOM nodes.

```js
var nodes = $L.parseHTML('<div class="card">Hello</div>');
// [<div class="card">Hello</div>]
```

### $L.parseXML(xmlString)

Parses an XML string and returns an XML Document.

```js
var doc = $L.parseXML('<root><item>1</item></root>');
```

### $L.Evaluate(code)

Evaluates a JS expression in global scope or returns `undefined` on error.

```js
$L.Evaluate('2 + 3');  // 5
```

### Type Checking

| Method | Returns |
|--------|---------|
| `$L.isFunction(obj)` | `true` if `obj` is a function |
| `$L.isPlainObject(obj)` | `true` if `obj` is a plain object (not array, DOM, etc.) |
| `$L.isEmptyObject(obj)` | `true` if object has no own enumerable properties |
| `$L.isArray(obj)` | `true` if Array (uses `Array.isArray`) |
| `$L.isNumeric(val)` | `true` if value is finite and numeric |
| `$L.isWindow(obj)` | `true` if `obj` is a window object |

### $L.getScreenDetails()

Returns an object with screen metrics:

```js
var screen = $L.getScreenDetails();
/*
{
    screenWidth, screenHeight,
    availWidth, availHeight,
    windowWidth, windowHeight,
    bodyWidth, bodyHeight
}
*/
```

---

## FastDOM Integration

`$L.fastdom` provides batched read/write operations to avoid layout thrashing.

| Method | Description |
|--------|-------------|
| `$L.fastdom.measure(callback)` | Schedule a read operation (returns ID) |
| `$L.fastdom.mutate(callback)` | Schedule a write/mutation operation (returns ID) |
| `$L.fastdom.clear(id)` | Cancel a scheduled operation |

```js
// Correct pattern: read in measure, write in mutate
$L.fastdom.measure(function() {
    var h = $L('#source').height();
    
    $L.fastdom.mutate(function() {
        $L('#target').css('height', h + 'px');
    });
});
```

**Why?** Interleaving DOM reads and writes causes expensive forced reflows. FastDOM batches reads together, then writes together, in a single animation frame.

---

## Global Properties

| Property | Description |
|----------|-------------|
| `$L.expando` | Unique string key used for internal data storage |
| `$L.regex` | Internal regex patterns used by the library |
| `$L._meta.support` | Browser feature detection flags |
| `$L.userAgent` | Parsed user agent info |
| `$L.rtlScrollType` | RTL scroll behavior type for the browser |
| `$L.fn` | Prototype object; extend to add custom instance methods |
