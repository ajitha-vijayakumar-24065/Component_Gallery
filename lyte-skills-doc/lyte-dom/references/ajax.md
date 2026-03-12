# AJAX Module — `lyte-dom-ajax.js`

The AJAX module provides HTTP request utilities with a promise-like API, global AJAX events, and convenient shorthand methods. Requires the **core utils** module.

**Source**: `lyte-dom/modules/lyte-dom-ajax.js` (~669 lines, ~6KB minified)

---

## $L.ajax(options)

The primary method for making HTTP requests. Returns an `lXHR` (lyte XMLHttpRequest) object.

```js
$L.ajax({
    url: '/api/users',
    type: 'GET',
    dataType: 'json',
    success: function(data, status, lXHR) {
        console.log(data);
    },
    error: function(lXHR, status, errorThrown) {
        console.error(errorThrown);
    },
    complete: function(lXHR, status) {
        console.log('done');
    }
});
```

### Full Options Table

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `url` | String | Current page | Request URL |
| `type` | String | `"GET"` | HTTP method: `"GET"`, `"POST"`, `"PUT"`, `"DELETE"`, `"PATCH"` |
| `data` | Object/String | — | Data to send. Object is serialized to query string (GET) or body (POST) |
| `dataType` | String | Intelligent guess | Expected response type: `"json"`, `"xml"`, `"html"`, `"text"`, `"script"` |
| `contentType` | String | `"application/x-www-form-urlencoded; charset=UTF-8"` | Content-Type header for sending data |
| `headers` | Object | `{}` | Additional request headers |
| `async` | Boolean | `true` | Whether the request is asynchronous |
| `timeout` | Number | `0` | Timeout in milliseconds (0 = no timeout) |
| `cache` | Boolean | `true` (false for `dataType:"script"`) | If `false`, appends `_=timestamp` to prevent caching |
| `processData` | Boolean | `true` | If `false`, don't convert `data` to query string |
| `crossDomain` | Boolean | auto-detect | Force cross-domain request |
| `username` | String | — | HTTP auth username |
| `password` | String | — | HTTP auth password |
| `global` | Boolean | `true` | Whether to trigger global AJAX events |
| `traditional` | Boolean | `false` | Use traditional-style param serialization |
| `xhrFields` | Object | — | Properties to set on the native XMLHttpRequest (e.g., `{ withCredentials: true }`) |

### Callback Options

| Callback | Parameters | When Called |
|----------|-----------|-------------|
| `beforeSend(lXHR, settings)` | lXHR object, settings | Before sending. Return `false` to cancel. |
| `success(data, status, lXHR)` | Parsed data, status string, lXHR | On success (2xx status) |
| `error(lXHR, status, error)` | lXHR, status string, error thrown | On HTTP error |
| `complete(lXHR, status)` | lXHR, status string | After success or error |
| `statusCode` | Object | Map of status codes to callbacks |

```js
$L.ajax({
    url: '/api/resource',
    statusCode: {
        404: function() { console.log('Not found'); },
        403: function() { console.log('Forbidden'); },
        500: function() { console.log('Server error'); }
    }
});
```

---

## lXHR Object (Return Value)

`$L.ajax()` returns an `lXHR` object — a superset of the native XMLHttpRequest with promise-like methods.

### Promise-Like Methods

| Method | Description |
|--------|-------------|
| `.done(callback)` | Called on success. `callback(data, status, lXHR)`. Chainable. |
| `.fail(callback)` | Called on error. `callback(lXHR, status, error)`. Chainable. |
| `.always(callback)` | Called after done or fail. `callback(dataOrLXHR, status)`. Chainable. |
| `.then(successFn, errorFn)` | Combined done/fail. Chainable. |

```js
$L.ajax({ url: '/api/data', dataType: 'json' })
    .done(function(data) {
        console.log('Success:', data);
    })
    .fail(function(lXHR, status, error) {
        console.error('Error:', error);
    })
    .always(function() {
        $L('#loader').removeClass('active');
    });
```

### lXHR Properties & Methods

| Member | Description |
|--------|-------------|
| `.status` | HTTP status code (e.g., 200, 404) |
| `.statusText` | HTTP status text |
| `.responseText` | Raw response text |
| `.responseXML` | Parsed XML response (if applicable) |
| `.readyState` | 0–4 standard XHR readyState |
| `.abort()` | Cancels the request |
| `.setRequestHeader(name, value)` | Set a request header (call before send) |
| `.getResponseHeader(name)` | Get a response header |
| `.getAllResponseHeaders()` | Get all response headers as string |
| `.overrideMimeType(type)` | Override the response MIME type |
| `.statusCode(map)` | Add status code callbacks after creation |

```js
var request = $L.ajax({ url: '/api/long-process' });

// Abort after 5 seconds if still pending
setTimeout(function() {
    if (request.readyState < 4) {
        request.abort();
    }
}, 5000);
```

---

## Shorthand Methods

### $L.get(url, [data], [success], [dataType])

```js
$L.get('/api/users', function(data) {
    console.log(data);
});

$L.get('/api/users', { role: 'admin' }, function(data) {
    console.log(data);
}, 'json');
```

### $L.post(url, [data], [success], [dataType])

```js
$L.post('/api/users', {
    name: 'Jane',
    email: 'jane@example.com'
}, function(response) {
    console.log('Created:', response);
});
```

### $L.getJSON(url, [data], [success])

Shorthand for `$L.get` with `dataType: 'json'`.

```js
$L.getJSON('/api/config').done(function(config) {
    console.log(config.settingName);
});

$L.getJSON('/api/search', { q: 'test' }, function(results) {
    console.log(results);
});
```

### $L.getScript(url, [success])

Loads and executes a JavaScript file.

```js
$L.getScript('/plugins/chart.js', function() {
    // chart.js is now loaded and executed
    initChart();
});
```

---

## Global AJAX Defaults

### $L.ajaxSetup(options)

Set default options for all future AJAX requests.

```js
$L.ajaxSetup({
    headers: {
        'X-CSRF-Token': csrfToken,
        'Accept': 'application/json'
    },
    timeout: 30000,
    contentType: 'application/json; charset=UTF-8'
});
```

### $L.ajaxSettings

Object containing the current global defaults. Modified by `$L.ajaxSetup()`.

---

## Common AJAX Patterns

### RESTful CRUD

```js
// CREATE
$L.ajax({
    url: '/api/records',
    type: 'POST',
    contentType: 'application/json',
    data: JSON.stringify({ name: 'New Record', status: 'active' }),
    dataType: 'json'
}).done(function(record) {
    console.log('Created:', record.id);
});

// READ
$L.getJSON('/api/records/123').done(function(record) {
    console.log(record);
});

// UPDATE
$L.ajax({
    url: '/api/records/123',
    type: 'PUT',
    contentType: 'application/json',
    data: JSON.stringify({ name: 'Updated Name' }),
    dataType: 'json'
}).done(function(record) {
    console.log('Updated:', record);
});

// DELETE
$L.ajax({
    url: '/api/records/123',
    type: 'DELETE'
}).done(function() {
    console.log('Deleted');
});
```

### File Upload

```js
var formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('description', 'My file');

$L.ajax({
    url: '/api/upload',
    type: 'POST',
    data: formData,
    processData: false,          // Don't serialize FormData
    contentType: false,          // Let browser set multipart boundary
    success: function(response) {
        console.log('Uploaded:', response);
    }
});
```

### Request with Authentication

```js
$L.ajax({
    url: '/api/protected',
    type: 'GET',
    headers: {
        'Authorization': 'Bearer ' + token
    },
    xhrFields: {
        withCredentials: true    // Send cookies cross-origin
    },
    dataType: 'json'
}).done(function(data) {
    console.log(data);
}).fail(function(lXHR) {
    if (lXHR.status === 401) {
        redirectToLogin();
    }
});
```

### Serialization

When `processData` is `true` (default), object data is serialized:

```js
// GET: appended as query string → /api/search?q=test&page=1
$L.get('/api/search', { q: 'test', page: 1 });

// POST: sent as form-encoded body → q=test&page=1
$L.post('/api/search', { q: 'test', page: 1 });

// To send JSON body:
$L.ajax({
    url: '/api/data',
    type: 'POST',
    contentType: 'application/json',
    data: JSON.stringify({ q: 'test', page: 1 }),
    processData: false
});
```

### Chaining Multiple Requests

```js
// Sequential dependent requests
$L.getJSON('/api/user/me').done(function(user) {
    $L.getJSON('/api/teams/' + user.teamId).done(function(team) {
        console.log(user.name, 'belongs to', team.name);
    });
});
```

### Error Handling Pattern

```js
function apiRequest(method, url, data) {
    return $L.ajax({
        url: url,
        type: method,
        contentType: 'application/json',
        data: data ? JSON.stringify(data) : undefined,
        dataType: 'json',
        processData: false,
        timeout: 15000
    }).fail(function(lXHR, status, error) {
        if (status === 'timeout') {
            showNotification('Request timed out');
        } else if (lXHR.status === 0) {
            showNotification('Network error');
        } else {
            showNotification('Error: ' + lXHR.status + ' ' + error);
        }
    });
}

// Usage
apiRequest('GET', '/api/users')
    .done(function(users) { renderUsers(users); });

apiRequest('POST', '/api/users', { name: 'John' })
    .done(function(user) { addUserToList(user); });
```
