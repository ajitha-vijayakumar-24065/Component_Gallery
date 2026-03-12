# Lyte Component — Advanced Patterns

## Table of Contents

1. [Custom Element Class Extensions](#custom-element-class-extensions)
2. [Lazy Registration with IdleTaskScheduler](#lazy-registration)
3. [Performance Tracking](#performance-tracking)
4. [Server-Side Rendering (SSR)](#server-side-rendering)
5. [Widget Sandboxing](#widget-sandboxing)
6. [Pre/Post Register Pattern](#prepost-register-pattern)
7. [Error Codes](#error-codes)
8. [Browser Compatibility](#browser-compatibility)

---

## Custom Element Class Extensions

You can pass a custom ES6 class as the 5th argument to `Lyte.Component.register()`:

```js
class MyAdvancedElement extends HTMLElement {
    connectedCallback() {
        super.connectedCallback();
        // Custom DOM behavior
    }
}

Lyte.Component.register("advanced-comp", {
    // ... definition
}, { /* options */ }, null, MyAdvancedElement);
```

This lets you extend the base custom element prototype with additional DOM-level behavior before the Lyte component lifecycle takes over.

---

## Lazy Registration

Lyte uses an `IdleTaskScheduler` backed by `requestIdleCallback` to defer component registration until the browser is idle. The internal `_registerComponentFn` is a generator function (`function*`) that yields between steps:

1. Parse and validate the definition
2. Set up observers and computed bindings
3. Compile the template if needed
4. Define the custom element

This means components can be registered on page load without blocking the main thread. The scheduler processes them during idle periods.

---

## Performance Tracking

Enable performance tracking to measure component registration and rendering times:

```js
// Track individual component registration time
Lyte.Component.registerPerf["my-component"]; // Contains timing data after registration

// Enable store performance logging
Lyte.perfomance = true; // Note: this is the actual property name (typo in framework)
```

---

## Server-Side Rendering (SSR)

Lyte provides SSR variants of each module:

| Module | SSR File |
|--------|----------|
| Core | `lyte-ssr.js` / `lyte-ssr.min.js` |
| Component | `component/lyte-c-ssr.js` |
| RC | `rc/lyte-rc-ssr.js` |
| CS | `cs/lyte-cs-ssr.js` |

SSR options are passed in the component registration options:

```js
Lyte.Component.register("my-component", {
    // ... definition
}, {
    ssr: {
        // SSR-specific configuration
    }
});
```

The SSR builds exclude browser-specific APIs and provide server-compatible rendering paths.

---

## Widget Sandboxing

The widget system (`lyte-widget.js`) enables sandboxed component rendering:

- **Shadow DOM mode**: Components render inside Shadow DOM boundaries
- **iframe mode**: Components render in sandboxed iframes with `postMessage` communication

Key behaviors:
- `window.isLyteWidget = true` is set in widget contexts
- DOM APIs (`getElementById`, `querySelector`, `addEventListener`) are overridden to work within shadow boundaries
- Cross-frame communication uses numeric message codes
- `widgetScopeMap` tracks per-widget `Lyte` instances

```js
// Widget-scoped component registration
Lyte.Component.register("widget-comp", {
    // ... definition
}, {}, "myWidgetScope");
```

---

## Pre/Post Register Pattern

During component registration, Lyte temporarily extends `Function.prototype` to enable the fluent observer/computed syntax:

```
_preRegister() → adds Function.prototype.on, .observes, .computed
  ↓
component processing (observers, computed, lifecycle binding)
  ↓
_postRegister() → removes Function.prototype extensions
```

This is why `.observes()`, `.computed()`, and `.on()` work inside component definitions but not in general code.

---

## Error Codes

Lyte uses centralized error codes registered via `Lyte.registerErrorCodes({})`:

| Range | Domain | Examples |
|-------|--------|---------|
| `LC001`–`LC021` | Component | Registration errors, lifecycle issues |
| `LD01`–`LD32` | Data layer | Model, adapter, serializer errors |
| `ERR01`–`ERR35` | Validation | Property validation, type mismatches |

---

## Browser Compatibility

Lyte provides ES5 builds for older browsers:

| Build | Target |
|-------|--------|
| `lyte.js` / `lyte-c.js` | Modern browsers (ES6+) |
| `lyte-es5.js` / `lyte-c-es5.js` | IE11, Edge Legacy |

Internal flags for browser detection:
- `_Lyte._ie` — Internet Explorer
- `_Lyte._ed` — Edge Legacy
- `_Lyte._ms` — Microsoft browsers

The `polyfill-bundle.js` and `custom-elements-es5-adapter.js` provide additional compatibility.
