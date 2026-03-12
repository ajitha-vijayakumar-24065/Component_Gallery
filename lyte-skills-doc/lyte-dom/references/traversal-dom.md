# Traversal & DOM Module — `lyte-dom-traversal.js`

The traversal module adds DOM walking, attribute manipulation, CSS get/set, class manipulation, dimension helpers, and positioning methods to `$L` collections. Requires the **core utils** module.

**Source**: `lyte-dom/modules/lyte-dom-traversal.js` (~1423 lines, ~6KB minified)

---

## DOM Traversal Methods

All traversal methods return a new `$L` collection (chainable).

### Tree Walking

| Method | Description |
|--------|-------------|
| `.parent([selector])` | Immediate parent(s) of each element, optionally filtered |
| `.parents([selector])` | All ancestors up to `<html>`, optionally filtered |
| `.parentsUntil(selector [, filter])` | Ancestors up to (but not including) `selector`, optionally filtered |
| `.closest(selector)` | Nearest ancestor matching selector (including self) |
| `.offsetParent()` | Nearest positioned ancestor |
| `.children([selector])` | Direct children, optionally filtered |
| `.contents()` | All child nodes including text/comment nodes |
| `.siblings([selector])` | All siblings (not self), optionally filtered |
| `.next([selector])` | Next sibling, optionally filtered |
| `.nextAll([selector])` | All following siblings, optionally filtered |
| `.nextUntil(selector [, filter])` | Following siblings up to `selector` |
| `.prev([selector])` | Previous sibling, optionally filtered |
| `.prevAll([selector])` | All preceding siblings, optionally filtered |
| `.prevUntil(selector [, filter])` | Preceding siblings up to `selector` |

### Examples

```js
// Find the nearest container ancestor
$L('.item').closest('.container');

// Get all parents until a boundary
$L('.deep-child').parentsUntil('.root');

// Siblings navigation
$L('.current').siblings('.item');    // All sibling .items
$L('.current').next();               // Immediate next sibling
$L('.current').nextAll('.highlight'); // All next with class
$L('.current').nextUntil('.divider');// Next siblings until .divider

// Children
$L('#menu').children('li');          // Direct <li> children
$L('#editor').contents();            // Including text nodes
```

---

## Static Traversal

### $L.traverseUp(element, fn)

Walks up the DOM tree from `element`, calling `fn(ancestor)` at each step. Return `false` to stop.

```js
$L.traverseUp(myEl, function(ancestor) {
    if (ancestor.classList.contains('boundary')) {
        return false; // stop traversing
    }
    // do something with ancestor
});
```

---

## Attribute & Property Manipulation

### .attr(name [, value])

Get or set HTML attributes.

```js
// Get
var href = $L('a.link').attr('href');
var id = $L('#el').attr('id');

// Set single
$L('a.link').attr('href', '/new-path');

// Set multiple
$L('input').attr({
    'placeholder': 'Enter name',
    'maxlength': '50',
    'aria-label': 'Name input'
});
```

### .removeAttr(name)

Removes an attribute from all elements in the collection.

```js
$L('input').removeAttr('disabled');
$L('.card').removeAttr('data-old-id');
```

### .prop(name [, value])

Get or set DOM properties (boolean properties like `checked`, `disabled`, `selected`).

```js
// Get
var isChecked = $L('#cb').prop('checked');    // true/false
var isDisabled = $L('#btn').prop('disabled'); // true/false

// Set
$L('#cb').prop('checked', true);
$L('#btn').prop('disabled', false);
```

> **attr vs prop**: Use `.attr()` for HTML attributes (strings). Use `.prop()` for DOM properties (booleans, objects). For `checked`, `disabled`, `selected` — prefer `.prop()`.

### .removeProp(name)

Removes a property set by `.prop()`.

### .val([value])

Get or set the value of form elements.

```js
// Get
var email = $L('#email').val();

// Set
$L('#email').val('user@example.com');
$L('select').val('option2');  // Select option with value "option2"
```

---

## Static Attribute Helpers

| Method | Description |
|--------|-------------|
| `$L.attr(element, name, value)` | Get/set attribute on raw DOM element |
| `$L.prop(element, name, value)` | Get/set property on raw DOM element |
| `$L.removeAttr(element, name)` | Remove attribute from raw DOM element |

---

## Class Manipulation

| Method | Description |
|--------|-------------|
| `.addClass(classNames)` | Add one or more classes (space-separated string) |
| `.removeClass(classNames)` | Remove one or more classes |
| `.toggleClass(classNames [, state])` | Toggle classes. If `state` is `true`, adds; if `false`, removes |
| `.hasClass(className)` | Returns `true` if ANY element in collection has the class |

```js
$L('.card').addClass('active highlighted');
$L('.card').removeClass('hidden inactive');
$L('.card').toggleClass('expanded');
$L('.card').toggleClass('selected', isSelected); // force add/remove

if ($L('.card').hasClass('active')) {
    // at least one .card has 'active' class
}
```

---

## CSS Manipulation

### .css(name [, value])

Get computed style or set inline styles.

```js
// Get (returns computed style of first element)
var bg = $L('#box').css('background-color');
var display = $L('#box').css('display');

// Set single
$L('#box').css('background-color', '#f00');
$L('#box').css('opacity', 0.5);

// Set multiple
$L('#box').css({
    'background-color': '#f00',
    'border': '1px solid #ccc',
    'padding': '10px',
    'display': 'flex'
});
```

### Static CSS

```js
$L.css(element, 'background-color');             // Get
$L.css(element, 'background-color', '#f00');     // Set
$L.style(element, 'background-color', '#f00');   // Direct style set
```

### Numeric Properties (no 'px' suffix needed)

`$L.cssNumber` defines properties that should not get automatic `px` suffix:

```
columnCount, fillOpacity, flexGrow, flexShrink, fontWeight,
lineHeight, opacity, order, orphans, widows, zIndex, zoom
```

For all other numeric values, `px` is appended automatically:

```js
$L('#box').css('width', 100);     // becomes '100px'
$L('#box').css('opacity', 0.5);   // stays 0.5 (in cssNumber list)
```

---

## Dimensions

| Method | Get | Set | Description |
|--------|-----|-----|-------------|
| `.height([value])` | ✓ | ✓ | Content height (no padding/border/margin) |
| `.width([value])` | ✓ | ✓ | Content width |
| `.innerHeight()` | ✓ | — | Height + padding |
| `.innerWidth()` | ✓ | — | Width + padding |
| `.outerHeight([includeMargin])` | ✓ | — | Height + padding + border [+ margin] |
| `.outerWidth([includeMargin])` | ✓ | — | Width + padding + border [+ margin] |

```js
var h = $L('#box').height();          // Content height as number
var w = $L('#box').width();           // Content width as number
var ih = $L('#box').innerHeight();    // height + padding
var ow = $L('#box').outerWidth(true); // width + padding + border + margin

$L('#box').height(200);               // Set height to 200px
$L('#box').width('50%');              // Set with string value
```

**Special handling for `window` and `document`**:

```js
$L(window).height();    // window.innerHeight
$L(document).height();  // max(body.scrollHeight, body.offsetHeight, html.clientHeight, ...)
```

---

## Positioning

### .offset()

Returns `{ top, left }` relative to the document (viewport + scroll).

```js
var pos = $L('#element').offset();
console.log(pos.top, pos.left);
```

### .offset({ top, left })

Sets the position via CSS `top`/`left` adjustments.

### .position()

Returns `{ top, left }` relative to the `.offsetParent()`.

```js
var rel = $L('#child').position();
```

### .scrollTop([value]) / .scrollLeft([value])

Get or set scroll position.

```js
// Get
var scrollY = $L('#scrollable').scrollTop();
var scrollX = $L('#scrollable').scrollLeft();

// Set
$L('#scrollable').scrollTop(0);   // Scroll to top
$L(window).scrollTop(500);        // Scroll window

// Works with window and document too
$L(window).scrollTop();
$L(document).scrollLeft();
```

---

## Hooks System

Lyte-dom provides hooks for customizing behavior of attribute, CSS, property, and value operations.

### $L.attrHooks

Custom get/set behavior for specific attributes.

### $L.cssHooks

Custom get/set behavior for CSS properties. Example: vendor-prefixed properties.

### $L.valHooks

Custom get/set behavior for `.val()` by element type.

### $L.propNames

Maps attribute names to their DOM property names (e.g., `"class" → "className"`, `"for" → "htmlFor"`).

```js
// Example: custom CSS hook
$L.cssHooks['customProp'] = {
    get: function(elem) {
        return elem.style.getPropertyValue('--custom-prop');
    },
    set: function(elem, value) {
        elem.style.setProperty('--custom-prop', value);
    }
};
```
