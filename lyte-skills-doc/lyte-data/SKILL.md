---
name: lyte-data
description: How to use the Lyte framework data layer for managing models, records, adapters, and serializers. Covers Lyte.Store APIs (registerModel, findAll, findRecord, createRecord, deleteRecord, peekAll, peekRecord, pushPayload), model definitions with Lyte.attr(), relationships (Lyte.belongsTo, Lyte.hasMany), record state tracking (isNew, isModified, isDeleted, isDirty), adapters (buildURL, headersForRequest, processRequest), serializers (normalize, serialize, payloadKey), custom data types, validators, batch operations, and IndexedDB persistence. Use this skill whenever the user asks about Lyte data models, store operations, fetching/creating/deleting records, model relationships, adapters, serializers, or anything data-management related in a Lyte application — even if they just say "fetch data" or "save a record" in a Lyte context.
---

# Lyte Data Layer

The Lyte data layer (`lyte-d.js`) provides a client-side data store with models, adapters, and serializers — similar to Ember Data. It manages the lifecycle of records, handles API communication, and supports IndexedDB persistence.

## Models

### Defining a Model

```js
Lyte.Store.registerModel("user", {
    name: Lyte.attr("string", { default: "" }),
    email: Lyte.attr("string"),
    age: Lyte.attr("number"),
    isActive: Lyte.attr("boolean", { default: true }),
    metadata: Lyte.attr("object", { default: {} }),
    tags: Lyte.attr("array", { default: [] }),
    posts: Lyte.hasMany("post"),
    profile: Lyte.belongsTo("profile")
}, {
    extends: "base-model",   // Inherit from another model
    primaryKey: "id",        // Default primary key field
    actions: { /* model-level actions */ },
    idb: { /* IndexedDB config */ },
    sort: { /* default sort config */ }
});
```

### Field Types

| Type | Usage |
|------|-------|
| `"string"` | `Lyte.attr("string", { default: "" })` |
| `"number"` | `Lyte.attr("number", { default: 0 })` |
| `"boolean"` | `Lyte.attr("boolean", { default: false })` |
| `"object"` | `Lyte.attr("object", { default: {} })` |
| `"array"` | `Lyte.attr("array", { default: [] })` |
| Custom | `Lyte.attr("customType")` — see Custom Data Types |

### Relationships

```js
Lyte.Store.registerModel("post", {
    title: Lyte.attr("string"),
    body: Lyte.attr("string"),
    author: Lyte.belongsTo("user"),         // Single relationship
    comments: Lyte.hasMany("comment"),       // Collection relationship
    tags: Lyte.hasMany("tag", {
        // Relationship options
    })
});
```

- `Lyte.belongsTo(modelName, opts)` — a single related record
- `Lyte.hasMany(modelName, opts)` — a collection of related records

## Store Operations

The store is a singleton accessible as `Lyte.Store` or `store`.

### Fetching Records

```js
// Fetch all records (makes API call via adapter)
Lyte.Store.findAll("user", queryParams, cacheQuery, cacheData, customData)
    .then(function(users) {
        // users is an array of record objects
    });

// Fetch a single record by primary key
Lyte.Store.findRecord("user", "123", queryParams)
    .then(function(user) {
        console.log(user.name);
    });
```

### Peeking (Cache-Only)

```js
// Get all cached records without making an API call
var cachedUsers = Lyte.Store.peekAll("user");

// Get a single cached record
var user = Lyte.Store.peekRecord("user", "123");
```

### Creating Records

```js
var newUser = Lyte.Store.createRecord("user", {
    name: "Jane Doe",
    email: "jane@example.com",
    age: 30
});
// newUser.$.isNew === true
```

### Deleting Records

```js
Lyte.Store.deleteRecord("user", "123");
// Marks the record for deletion; record.$.isDeleted === true
```

### Pushing External Data

```js
// Push data into the store without an API call
Lyte.Store.pushPayload("user", {
    id: "456",
    name: "External User",
    email: "ext@example.com"
}, deserializationFlag);
```

### Unloading Records

```js
// Remove a record from store without delete API call
Lyte.Store.unloadRecord("user", "123");

// Remove all records of a type
Lyte.Store.unloadAll("user");
```

### Batch Operations

```js
Lyte.Store.batch(function() {
    // Multiple operations batched into fewer API calls
    Lyte.Store.findRecord("user", "1");
    Lyte.Store.findRecord("user", "2");
    Lyte.Store.findRecord("user", "3");
});
```

### Cache Management

```js
Lyte.Store.clearCachedQuery("user", key, cacheQuery);
```

### Model Introspection

```js
var userModel = Lyte.Store.modelFor("user");
```

## Record Object

Each record has a `$` metadata object (`$Record`) that tracks its state:

| Property | Type | Description |
|----------|------|-------------|
| `$.isNew` | boolean | Record created locally, not yet persisted |
| `$.isModified` | boolean | Record has local changes |
| `$.isDeleted` | boolean | Record marked for deletion |
| `$.isPersisted` | boolean | Record successfully saved to server |
| `$.isError` | boolean | Last operation resulted in error |
| `$.isUnloaded` | boolean | Record removed from store |
| `$.isDirty()` | function | Checks modification state including relationships |
| `$.pK` | string | Primary key value |
| `$.model` | object | Reference to model definition |
| `$.undoStack` | array | Undo history |
| `$.redoStack` | array | Redo history |

### Example

```js
var user = Lyte.Store.createRecord("user", { name: "Test" });
console.log(user.$.isNew);       // true
console.log(user.$.isModified);  // false

user.name = "Updated";
console.log(user.$.isDirty());   // true
```

## Adapters

Adapters handle API communication — URL construction, request methods, headers, and response processing.

### Registering an Adapter

```js
store.adapter.extends({
    namespace: "api/v2",
    actionNamespace: "",
    host: "https://api.example.com",
    withCredentials: true,

    buildURL: function(modelName, id, snapshot, requestType) {
        // Customize URL construction
        return this._super(modelName, id, snapshot, requestType);
    },

    methodForRequest: function(params) {
        // Customize HTTP method
        return "GET"; // or "POST", "PUT", "DELETE"
    },

    headersForRequest: function(params) {
        return {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        };
    },

    processRequest: function(url, method, data, customData) {
        // Intercept/modify the actual request
        return this._super(url, method, data, customData);
    },

    parseResponse: function(response) {
        // Transform raw API response before store processing
        return response;
    },

    parseRequest: function(request) {
        // Transform request before sending
        return request;
    },

    reloadRecord: function(store, modelName, id) {
        // Custom reload logic
    },

    reloadAll: function(store, modelName) {
        // Custom reload-all logic
    }
});
```

### Adapter Keywords

| Keyword | Purpose |
|---------|---------|
| `namespace` | URL prefix for all requests |
| `actionNamespace` | URL prefix for action-specific requests |
| `host` | Base URL / domain |
| `withCredentials` | Send cookies in CORS requests |
| `buildURL` | Construct the request URL |
| `methodForRequest` | Determine HTTP method |
| `headersForRequest` | Set request headers |
| `processRequest` | Intercept before sending |
| `parseResponse` | Transform API response |
| `parseRequest` | Transform outgoing request |
| `reloadRecord` | Re-fetch a single record |
| `reloadAll` | Re-fetch all records |

## Serializers

Serializers transform data between the API format and the store format.

### Registering a Serializer

```js
store.serializer.extends({
    payloadKey: function(modelName) {
        // Key in the API response that contains the data
        return modelName + "s"; // e.g., "users"
    },

    normalize: function(modelName, hash) {
        // Transform a single record from API format to store format
        return hash;
    },

    normalizeResponse: function(store, modelName, payload, id, requestType) {
        // Transform the full API response
        return payload;
    },

    serialize: function(record, options) {
        // Transform store record to API format for sending
        return record;
    },

    serializeKey: function(key) {
        // Transform property key for API (e.g., camelCase to snake_case)
        return key;
    },

    deserializeKey: function(key) {
        // Transform API key for store (e.g., snake_case to camelCase)
        return key;
    },

    extractMeta: function(store, modelName, payload) {
        // Extract pagination/meta info from response
        return payload.meta;
    },

    serializeRecord: function(snapshot, options) {
        // Custom record serialization
        return this._super(snapshot, options);
    },

    normalizeRecord: function(store, modelName, hash) {
        // Custom record normalization
        return hash;
    }
});
```

## Custom Data Types

Define reusable field types:

```js
Lyte.registerDataType("timestamp", {
    serialize: function(value) {
        return value ? value.toISOString() : null;
    },
    deserialize: function(value) {
        return value ? new Date(value) : null;
    }
});

// Use in models
Lyte.Store.registerModel("event", {
    title: Lyte.attr("string"),
    startAt: Lyte.attr("timestamp"),
    endAt: Lyte.attr("timestamp")
});
```

## Validators

Register custom validators for model fields:

```js
Lyte.registerValidator("email", function(value) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
});
```

## IndexedDB Integration

Lyte supports offline persistence via IndexedDB through `LyteIDB`:

```js
Lyte.Store.registerModel("cached-item", {
    title: Lyte.attr("string"),
    data: Lyte.attr("object")
}, {
    idb: {
        // IndexedDB storage configuration
    }
});
```

The IDB module (`lyte-idb.js`) provides a web worker variant (`lyte-idb-worker.js`) for non-blocking database operations.

## Error Handling

Data layer errors use codes `LD01`–`LD32`. Handle errors through:

```js
Lyte.Store.findRecord("user", "123").then(
    function(user) { /* success */ },
    function(error) {
        console.error("Failed to fetch:", error);
    }
);
```

## Performance

Enable store performance logging:

```js
Lyte.perfomance = true; // Logs request timing (note: typo is intentional — it's the actual property name)
```
