# Events Module — `lyte-dom-events.js`

The events module adds event binding, delegation, triggering, debouncing, and all common event shortcuts to `$L` collections. Requires the **core utils** module.

**Source**: `lyte-dom/modules/lyte-dom-events.js` (~756 lines, ~6KB minified)

---

## Event Binding

### .on(events, [selector], [data], handler)

Binds one or more event handlers.

| Parameter | Type | Description |
|-----------|------|-------------|
| `events` | `String` | Space-separated event names. Supports namespaces: `"click.myNS"` |
| `selector` | `String` (optional) | Delegate selector — handler fires only for matching descendants |
| `data` | `Any` (optional) | Data passed to `event.data` in the handler |
| `handler` | `Function` | `function(event) { ... }`. `this` = the element (or delegate target) |

```js
// Direct binding
$L('#btn').on('click', function(e) {
    console.log('clicked');
});

// Multiple events
$L('#input').on('focus blur', function(e) {
    console.log(e.type);
});

// With namespace (for easy removal later)
$L('#btn').on('click.myFeature', function(e) { ... });

// With data
$L('#btn').on('click', { id: 42 }, function(e) {
    console.log(e.data.id);  // 42
});
```

### Event Delegation

Pass a `selector` to handle events on dynamically created descendants:

```js
// Handle clicks on .item elements inside #list, even if added later
$L('#list').on('click', '.item', function(e) {
    var clickedItem = $L(this);  // the .item that was clicked
    clickedItem.toggleClass('selected');
});

// Delegation with multiple events
$L('#form').on('input change', '.field', function(e) {
    validate($L(this));
});
```

### .off(events, [selector], [handler])

Removes event handlers.

```js
// Remove specific handler
$L('#btn').off('click', myHandler);

// Remove all click handlers
$L('#btn').off('click');

// Remove namespaced events
$L('#btn').off('click.myFeature');

// Remove ALL events from element
$L('#btn').off();

// Remove delegated handler
$L('#list').off('click', '.item', myHandler);
$L('#list').off('click', '.item');  // Remove all delegated click handlers for .item
```

### .one(events, [selector], [data], handler)

Same as `.on()` but the handler executes at most **once** per element/event, then auto-removes itself.

```js
$L('#welcome').one('click', function() {
    console.log('This fires only once');
});

// Delegation: fires once per delegate target element
$L('#list').one('click', '.item', function() {
    console.log('First click on this item');
});
```

---

## Triggering Events

### .trigger(event, [extraData])

Triggers the specified event on each element, running handlers and (for native events) default browser behavior.

```js
$L('#form').trigger('submit');
$L('#input').trigger('change');
$L('#btn').trigger('click');

// With extra data
$L('#el').trigger('custom:update', { value: 42 });
```

### .triggerHandler(event, [extraData])

Like `.trigger()` but:
- Only fires handlers on the **first** element
- Does **NOT** bubble up the DOM
- Does **NOT** trigger default browser behavior
- Returns the handler's return value

```js
var result = $L('#input').triggerHandler('validate');
```

---

## $L.Event Constructor

Create a synthetic event object manually:

```js
var evt = new $L.Event('click');
evt.customProp = 'hello';
$L('#btn').trigger(evt);
```

### Event Object Properties

When a handler fires, the event object includes:

| Property | Description |
|----------|-------------|
| `e.type` | Event type string (e.g., `"click"`) |
| `e.target` | Element that originated the event |
| `e.currentTarget` | Element the handler is bound to |
| `e.delegateTarget` | Element that `.on()` was called on (for delegation) |
| `e.data` | Data passed via `.on()` |
| `e.namespace` | Namespace string (e.g., `"myFeature"`) |
| `e.timeStamp` | When the event was created |
| `e.result` | Return value of the previously executed handler |

### Event Methods

| Method | Description |
|--------|-------------|
| `e.preventDefault()` | Prevents default browser action |
| `e.stopPropagation()` | Stops bubbling to ancestor elements |
| `e.stopImmediatePropagation()` | Stops other handlers on same element AND stops bubbling |
| `e.isDefaultPrevented()` | Returns `true` if `.preventDefault()` was called |
| `e.isPropagationStopped()` | Returns `true` if `.stopPropagation()` was called |
| `e.isImmediatePropagationStopped()` | Returns `true` if `.stopImmediatePropagation()` was called |

---

## $L.debounce(callback, delay)

Returns a debounced version of `callback` that waits `delay` milliseconds after the last invocation before executing.

```js
// Search-as-you-type with 300ms debounce
var debouncedSearch = $L.debounce(function(query) {
    $L.getJSON('/api/search?q=' + query);
}, 300);

$L('#search').on('input', function() {
    debouncedSearch($L(this).val());
});
```

---

## Event Shortcuts

The events module generates shortcut methods for all common DOM events. Each can be used in two ways:

```js
// As a handler binder (equivalent to .on('click', handler))
$L('#btn').click(function(e) { ... });

// As a trigger (equivalent to .trigger('click'))
$L('#btn').click();
```

### Complete List of Event Shortcuts

| Mouse Events | Keyboard Events | Form Events | UI Events |
|-------------|----------------|-------------|-----------|
| `.click()` | `.keydown()` | `.change()` | `.scroll()` |
| `.dblclick()` | `.keyup()` | `.submit()` | `.resize()` |
| `.mousedown()` | `.keypress()` | `.select()` | `.error()` |
| `.mouseup()` | | `.focus()` | `.load()` |
| `.mousemove()` | | `.blur()` | `.unload()` |
| `.mouseenter()` | | `.focusin()` | `.ready()` |
| `.mouseleave()` | | `.focusout()` | |
| `.mouseover()` | | | |
| `.mouseout()` | | | |
| `.contextmenu()` | | | |

### .ready(handler)

Fires when the DOM is fully loaded (equivalent to `DOMContentLoaded`).

```js
$L(document).ready(function() {
    // DOM is ready
    $L('#app').addClass('initialized');
});

// Shorthand
$L(function() {
    // Same as above
});
```

---

## Internal Event System ($L.ev)

For advanced use, $L exposes the internal event system:

| Method | Description |
|--------|-------------|
| `$L.ev.add(elem, types, handler, data, selector)` | Low-level event binding |
| `$L.ev.removeEvents(elem, types, handler, selector)` | Low-level event removal |
| `$L.ev.trigger(elem, event, data)` | Low-level event trigger |
| `$L.ev.dispatch(nativeEvent)` | Internal dispatch handler |
| `$L.ev.addProp(name)` | Register a custom event property to copy from native events |
| `$L.ev.special` | Special event configurations (like `mouseenter`/`mouseleave` from `mouseover`/`mouseout`) |

```js
// Add custom property to all event objects
$L.ev.addProp('dataTransfer');

// Special event configuration
$L.ev.special.myEvent = {
    delegateType: 'click',
    bindType: 'click',
    handle: function(event) {
        // custom handling
    }
};
```

---

## Common Event Patterns

### Form Validation

```js
$L('#registration-form').on('submit', function(e) {
    e.preventDefault();
    
    var isValid = true;
    $L(this).find('input[required]').each(function(i, input) {
        if (!$L(input).val().trim()) {
            $L(input).addClass('error');
            isValid = false;
        } else {
            $L(input).removeClass('error');
        }
    });
    
    if (isValid) {
        this.submit();
    }
});
```

### Keyboard Navigation

```js
$L('#list').on('keydown', '.item', function(e) {
    var current = $L(this);
    
    switch (e.key) {
        case 'ArrowDown':
            e.preventDefault();
            current.next('.item').focus();
            break;
        case 'ArrowUp':
            e.preventDefault();
            current.prev('.item').focus();
            break;
        case 'Enter':
            current.trigger('click');
            break;
    }
});
```

### Debounced Resize

```js
$L(window).on('resize', $L.debounce(function() {
    var width = $L(window).width();
    $L('#panel').toggleClass('compact', width < 768);
}, 250));
```
