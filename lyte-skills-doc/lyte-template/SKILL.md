---
name: lyte-template
description: How to write Lyte framework templates with data bindings, control flow, helpers, and yields. Covers mustache-style binding syntax ({{property}}), conditional rendering (lyte-if, lyte-else, lyte-else-if), loops (lyte-for, lyte-for-in), switch statements (lyte-switch, lyte-case), action/method helpers, two-way binding (lbind), unbound rendering, yield slots, and template compilation. Use this skill whenever the user asks about Lyte template syntax, HTML bindings, conditional rendering in Lyte, iterating over arrays or objects in Lyte templates, template helpers, yield patterns, or how to structure a Lyte component's HTML template — even if they just ask "how do I show a list" or "add an if condition" in a Lyte project.
---

# Lyte Template System

Lyte templates use a mustache-style binding syntax inside HTML `<template>` elements. The template compiler converts these into efficient DOM update instructions (`_dynamicNodes`).

## Data Binding

### Text Bindings

```html
<template>
    <h1>{{ltPropTitle}}</h1>
    <p>Welcome, {{ltPropUserName}}!</p>
    <span>Count: {{ltPropCount}}</span>
</template>
```

### Attribute Bindings

```html
<template>
    <div class="card {{ltPropTheme}}">
        <img src="{{ltPropImageUrl}}" alt="{{ltPropAltText}}">
        <input type="text" value="{{ltPropValue}}" disabled="{{ltPropDisabled}}">
    </div>
</template>
```

### One-Time (Unbound) Rendering

Use `unbound` to render a value once without setting up reactive binding — useful for values that never change:

```html
<span>{{unbound ltPropStaticLabel}}</span>
```

### Two-Way Binding

Use `lbind` for two-way binding on form inputs:

```html
<input type="text" value="{{lbind ltPropSearchText}}">
<textarea>{{lbind ltPropDescription}}</textarea>
<select>
    <option value="{{lbind ltPropSelected}}">...</option>
</select>
```

When the user types into the input, `ltPropSearchText` is automatically updated.

## Conditional Rendering

### lyte-if / lyte-else / lyte-else-if

```html
<template>
    <div lyte-if="{{ltPropIsLoggedIn}}">
        <p>Welcome back, {{ltPropUserName}}!</p>
    </div>
    <div lyte-else-if="{{ltPropIsGuest}}">
        <p>Welcome, Guest.</p>
    </div>
    <div lyte-else>
        <p>Please log in.</p>
    </div>
</template>
```

The `lyte-if` attribute evaluates the expression — truthy values render the element, falsy values remove it from the DOM.

## Loops

### Array Iteration — lyte-for

```html
<template>
    <ul>
        <template lyte-for="{{ltPropItems}} item index">
            <li>{{index}}. {{item.name}} — {{item.price}}</li>
        </template>
    </ul>
</template>
```

The syntax is: `lyte-for="{{arrayProperty}} itemAlias indexAlias"`

- `itemAlias` — the current item in the iteration
- `indexAlias` — the zero-based index

### Object Iteration — lyte-for-in

```html
<template>
    <dl>
        <template lyte-for-in="{{ltPropSettings}} value key">
            <dt>{{key}}</dt>
            <dd>{{value}}</dd>
        </template>
    </dl>
</template>
```

The syntax is: `lyte-for-in="{{objectProperty}} valueAlias keyAlias"`

## Switch Statements

```html
<template>
    <div lyte-switch="{{ltPropStatus}}">
        <div lyte-case="active" lyte-break>
            <span class="badge green">Active</span>
        </div>
        <div lyte-case="pending" lyte-break>
            <span class="badge yellow">Pending</span>
        </div>
        <div lyte-case="inactive" lyte-break>
            <span class="badge red">Inactive</span>
        </div>
        <div lyte-default>
            <span class="badge gray">Unknown</span>
        </div>
    </div>
</template>
```

Always include `lyte-break` on each case to prevent fall-through.

## Actions and Methods

### Action Binding

Bind user interactions to component actions:

```html
<template>
    <button onclick="{{action 'handleClick'}}">Click Me</button>
    <button onclick="{{action 'deleteItem' item}}">Delete {{item.name}}</button>
    <input onchange="{{action 'onSearchChange'}}" value="{{lbind ltPropQuery}}">
</template>
```

Actions are defined in the component's `actions` object. Arguments after the action name are passed as parameters.

### Method Invocation

Call component methods inline for computed display values:

```html
<template>
    <span>{{method 'formatDate' item.createdAt}}</span>
    <div class="{{method 'getStatusClass' ltPropStatus}}">
        {{method 'formatCurrency' item.price 'USD'}}
    </div>
</template>
```

Methods are defined in the component's `methods` object. Unlike actions, methods return values for display.

## Built-in Helpers

| Helper | Usage | Description |
|--------|-------|-------------|
| `concat` | `{{concat firstName " " lastName}}` | String concatenation |
| `ifEquals` | `{{ifEquals status "active"}}` | Equality check |
| `negate` | `{{negate ltPropDisabled}}` | Boolean negation |
| `if` | `{{if condition trueVal falseVal}}` | Inline conditional |

### Custom Helpers

Register custom template helpers:

```js
Lyte.Component.registerHelper("currency", function(amount, currencyCode) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currencyCode || "USD"
    }).format(amount);
});
```

Use in templates:

```html
<span>{{currency item.price "EUR"}}</span>
```

## Yields (Slots)

Yields let parent components inject content into child component templates — similar to slots in other frameworks.

### Defining a Yield in a Child Component

```html
<!-- child-component template -->
<template>
    <div class="card">
        <div class="card-header">
            <lyte-yield yield-name="header"></lyte-yield>
        </div>
        <div class="card-body">
            <lyte-yield yield-name="body"></lyte-yield>
        </div>
        <div class="card-footer">
            <lyte-yield yield-name="footer"></lyte-yield>
        </div>
    </div>
</template>
```

### Filling Yields from a Parent

```html
<!-- parent template -->
<child-component>
    <template is="registerYield" yield-name="header">
        <h2>{{ltPropCardTitle}}</h2>
    </template>
    <template is="registerYield" yield-name="body">
        <p>{{ltPropCardContent}}</p>
    </template>
    <template is="registerYield" yield-name="footer">
        <button onclick="{{action 'onSave'}}">Save</button>
    </template>
</child-component>
```

## Component Composition

Use components inside other component templates:

```html
<template>
    <div class="user-list">
        <template lyte-for="{{ltPropUsers}} user index">
            <user-card
                lt-prop-name="{{user.name}}"
                lt-prop-email="{{user.email}}"
                lt-prop-avatar="{{user.avatarUrl}}"
                on-delete="{{action 'removeUser' user}}">
            </user-card>
        </template>
    </div>
</template>
```

## Template Compilation

Lyte compiles templates into `_dynamicNodes` arrays that describe where dynamic content lives in the DOM tree. This is typically handled by the build tooling.

### Runtime Compilation

For dynamic templates:

```js
Lyte.Component.compileDynamicTemplate(componentInstance, templateString);
```

### Safe DOM Manipulation

When you need to manipulate the DOM without breaking Lyte's bindings:

```js
Lyte.Component.doDomProcessing(function() {
    // DOM manipulation here is safe
    var el = this.$node.querySelector(".target");
    el.classList.add("highlight");
}, componentInstance);
```

### Compile API

```js
Lyte.Compile.getDynamicNodes(componentName, resolve, templateElement);
Lyte.Compile.compileComponent({ template: htmlString, js: jsString });
```

## Security

All template output is automatically sanitized through ZWAF (Zoho Web Application Firewall) which includes DOMPurify. This protects against XSS when rendering user-provided content in bindings.

For additional encoding needs:

```js
// Available via the embedded security module
Encoder.encodeForHTML(value);
Encoder.encodeForHTMLAttribute(value);
Encoder.encodeForJavaScript(value);
Encoder.encodeForCSS(value);
```
