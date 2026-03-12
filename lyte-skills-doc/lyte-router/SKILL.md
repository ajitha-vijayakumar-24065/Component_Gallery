---
name: lyte-router
description: How to set up and use routing in Lyte framework applications. Covers Lyte.Router.configureDefaults(), route configuration with nested routes, route registration with lifecycle hooks (beforeModel, model, afterModel, renderTemplate, afterRender, beforeExit, didDestroy), query parameters (sticky, refreshModel), dynamic segments, the link-to custom element for declarative navigation, programmatic transitions (transitionTo, replaceWith), and the TransitionMap for URL rewriting. Use this skill whenever the user asks about Lyte routing, navigation, URL handling, route models, query params, route transitions, the link-to element, or anything related to Lyte.Router — even if they just say "add a route" or "navigate to a page" in a Lyte project.
---

# Lyte Router

The Lyte router (`lyte-r.js`) provides URL-based routing for single-page applications with nested routes, dynamic segments, query parameters, and lifecycle hooks.

## Configuration

### Default Settings

```js
Lyte.Router.configureDefaults({
    history: "html5",              // "html5" for pushState, or hash-based
    baseURL: "/app",               // Base path for all routes
    linkActiveClass: "active",     // CSS class added to active link-to elements
    deferInit: false,              // Defer router initialization
    queryParamOptions: {
        sticky: true               // Query params persist across transitions
    }
});
```

### Defining Routes

```js
Lyte.Router.configureRoutes(function() {
    this.route("dashboard");
    
    this.route("users", function() {
        this.route("list");                              // /app/users/list
        this.route("detail", { path: "/:user_id" });     // /app/users/123
        this.route("edit", { path: "/:user_id/edit" });   // /app/users/123/edit
    });

    this.route("settings", function() {
        this.route("profile");      // /app/settings/profile
        this.route("security");     // /app/settings/security
    });
});
```

Nested routes inherit their parent's path. Dynamic segments use `:paramName` syntax.

## Route Registration

Register route handlers with lifecycle hooks:

```js
Lyte.Router.registerRoute("users.detail", {
    // --- Data Loading Hooks ---

    getDependencies: function() {
        // Return dependencies that must load before model
    },

    getResources: function() {
        // Return resources (CSS/JS) to inject
    },

    beforeModel: function(params) {
        // Runs before the model hook
        // Use for auth checks, redirects
        if (!isAuthenticated) {
            this.transitionTo("login");
        }
    },

    model: function(params) {
        // Return the model for this route
        // params.user_id comes from the dynamic segment
        return Lyte.Store.findRecord("user", params.user_id);
    },

    afterModel: function(model) {
        // Runs after model resolves
        // Use for model validation or enrichment
        if (!model) {
            this.transitionTo("users.list");
        }
    },

    redirect: function(model) {
        // Conditional redirect based on model
        if (model.$.isDeleted) {
            this.transitionTo("users.list");
        }
    },

    // --- Rendering Hooks ---

    renderTemplate: function() {
        // Customize which template/component renders
    },

    afterRender: function() {
        // DOM is ready — use for post-render setup
        document.title = "User: " + this.get("model.name");
    },

    setTitle: function() {
        return "User Detail";
    },

    // --- Exit Hooks ---

    beforeExit: function() {
        // Runs before leaving this route
        // Use for unsaved-changes confirmation
    },

    didDestroy: function() {
        // Route fully torn down
        // Clean up subscriptions, timers
    },

    // --- Query Parameters ---

    queryParams: [
        "tab",
        {
            sort: {
                sticky: true,            // Persists when navigating away and back
                refreshModel: true        // Re-runs model hook when sort changes
            }
        },
        {
            page: {
                sticky: false,
                refreshModel: true
            }
        }
    ],

    // --- Actions ---

    actions: {
        refresh: function() {
            this.refresh();
        },
        error: function(error) {
            console.error("Route error:", error);
        }
    }
}, {
    services: ["auth-service"],
    mixins: ["analytics-mixin"]
});
```

## Route Lifecycle Order

The hooks execute in this sequence:

```
getDependencies
    ↓
getResources
    ↓
beforeModel(params)
    ↓
model(params)
    ↓
afterModel(model)
    ↓
redirect(model)
    ↓
renderTemplate()
    ↓
afterRender()
```

On exit:

```
beforeExit()
    ↓
didDestroy()
```

## Route APIs

Inside route hooks (on `this`):

| Method | Description |
|--------|-------------|
| `this.transitionTo(routeName, ...args)` | Navigate to a different route |
| `this.replaceWith(routeName, ...args)` | Replace current URL (no history entry) |
| `this.refresh()` | Re-run the model hook |
| `this.setTitle(title)` | Set the page title |
| `this.setQueryParams(params)` | Update query parameters |
| `this.getQueryParams()` | Read current query parameters |
| `this.setDynamicParam(key, value)` | Update a dynamic segment |
| `this.getDynamicParam(key)` | Read a dynamic segment value |
| `this.removeFromCache()` | Remove this route's cached model |

## Programmatic Navigation

```js
// Navigate to a route
this.transitionTo("users.detail", userId);

// Navigate with query params
this.transitionTo("users.list", { queryParams: { page: 2, sort: "name" } });

// Replace current URL without history entry
this.replaceWith("dashboard");
```

## The `<link-to>` Element

Lyte provides a custom element for declarative navigation:

```html
<!-- Simple link -->
<link-to lt-prop-route="dashboard">
    Go to Dashboard
</link-to>

<!-- Link with dynamic params -->
<link-to lt-prop-route="users.detail" lt-prop-dp='["123"]'>
    View User
</link-to>

<!-- Link with query params -->
<link-to lt-prop-route="users.list" lt-prop-qp='{"page": 1, "sort": "name"}'>
    User List
</link-to>

<!-- Link with both dynamic and query params -->
<link-to 
    lt-prop-route="users.detail" 
    lt-prop-dp='["456"]' 
    lt-prop-qp='{"tab": "posts"}'>
    User Posts
</link-to>
```

### link-to Properties

| Attribute | Description |
|-----------|-------------|
| `lt-prop-route` | Target route name (dot notation for nested) |
| `lt-prop-dp` | Dynamic parameters as JSON array |
| `lt-prop-qp` | Query parameters as JSON object |

The `linkActiveClass` (default: `"active"`) is automatically added when the current route matches.

## Query Parameters

### Defining Query Params

In the route registration:

```js
queryParams: [
    "simpleParam",                    // Basic query param
    {
        sort: {
            sticky: true,             // Persists across transitions
            refreshModel: true         // Re-runs model hook on change
        }
    }
]
```

### Reading & Setting Query Params

```js
// In a route hook
var currentParams = this.getQueryParams();
console.log(currentParams.sort);

this.setQueryParams({ sort: "date", page: 1 });
```

### Sticky vs Non-Sticky

- **Sticky**: The parameter retains its value when navigating away and returning
- **Non-sticky** (default): The parameter resets to its default when leaving the route

## Transition Map

The `transition-map.js` module provides URL rewriting:

```js
TransitionMap.init({
    map: {
        "/old-path": "/new-path",
        "/legacy/:id": "/users/:id"
    },
    basePath: "/app"
});
```

Parameters in `{paramName}` or `:paramName` format are extracted and mapped to the new URL pattern.

## Nested Route Patterns

### Index Routes

```js
Lyte.Router.configureRoutes(function() {
    this.route("users", function() {
        // This is the index route — renders at /app/users
        this.route("index", { path: "/" });
        this.route("detail", { path: "/:user_id" });
    });
});
```

### Resource-Style Routes

```js
Lyte.Router.configureRoutes(function() {
    this.route("posts", function() {
        this.route("new");                                // /posts/new
        this.route("show", { path: "/:post_id" });        // /posts/123
        this.route("edit", { path: "/:post_id/edit" });    // /posts/123/edit
    });
});
```

## Route with Services and Mixins

```js
Lyte.Router.registerRoute("protected-route", {
    beforeModel: function() {
        var auth = this.$services["auth-service"];
        if (!auth.isAuthenticated) {
            this.transitionTo("login");
        }
    },
    model: function() {
        return Lyte.Store.findAll("secret-data");
    }
}, {
    services: ["auth-service"],
    mixins: ["logging-mixin"]
});
```

## Error Handling in Routes

```js
Lyte.Router.registerRoute("users", {
    model: function() {
        return Lyte.Store.findAll("user");
    },
    actions: {
        error: function(error, transition) {
            // Handle model loading errors
            console.error("Failed to load:", error);
            this.transitionTo("error-page");
        }
    }
});
```
