# Lyte CLI Commands Reference

Complete reference for every command available in the Lyte CLI toolchain.

---

## lyte new — Create a Project

Creates a new Lyte application with the default folder structure.

```bash
lyte new <app-name>
```

| Parameter | Description |
|-----------|-------------|
| `app-name` | Name of the application directory to create |

**What it creates:**
- Directory named `<app-name>` with default lyte files and folders
- `routes/`, `components/`, `build/build.js` (build configuration)
- `bower.json` with all Lyte dependencies
- Runs `bower install` automatically to install dependencies

```bash
# Example
lyte new blog-app
# Creates: blog-app/ with full project scaffold
```

---

## lyte generate — Scaffold Modules

Creates files with correct boilerplate for any Lyte module type.

```bash
lyte generate <module> <name> [options]
```

| Parameter | Description |
|-----------|-------------|
| `module` | One of: `route`, `component`, `helper`, `mixin`, `test`, `adapter`, `serializer`, `model`, `theme` |
| `name` | Identifier for the module |
| `options` | `-d <folder>` to nest inside a subdirectory |

### Generate Route

```bash
lyte generate route <route-name> [path]
```

| Parameter | Required | Description |
|-----------|----------|-------------|
| `route-name` | Yes | Name of the route |
| `path` | No | Custom URL path (relative). Defaults based on route name if omitted |

**Actions performed:**
1. Adds route entry in `router.js` under `Lyte.Router.configureRoutes`
2. Creates route file at `routes/<route-name>.js`

**Route types:**

| Type | Example |
|------|---------|
| Base | `lyte generate route favourites /blog/favourites` |
| With query params | `lyte generate route favourites /blog/favourites?review=true` |
| Nested | Generate as child route (path is always relative) |
| Dynamic | Use `:param` segments in path |
| Index | Index route for a parent |
| Wildcard | Catch-all routes |

```bash
# Base route with custom path
lyte generate route favourites /blog/favourites

# Route with default query parameters
lyte generate route favourites /blog/favourites?review=true
```

### Generate Component

```bash
lyte generate component <component-name> [-d <folder>]
```

**Naming rule:** Component names **MUST** have at least one hyphen (W3C Custom Elements spec). Valid: `blog-post`, `audio-player-controls`. Invalid: `post`, `AudioPlayerControls`.

**Files created (without `-d`):**
```
components/javascript/blogger-comp.js
components/templates/blogger-comp.html
components/styles/blogger-comp.css
```

**Files created (with `-d blogger`):**
```
components/javascript/blogger/blogger-comp.js
components/templates/blogger/blogger-comp.html
css/styles/blogger/blogger-comp.less
```

**With theming enabled** (`options.theming = true` in build.js): Instead of `.css` in `components/styles/`, a `.less` file is generated in the theme folder.

```bash
# Without folder
lyte generate component blogger-comp

# With folder
lyte generate component blogger-comp -d blogger
```

### Generate Model

```bash
lyte generate model <model-name> [-d <folder>]
```

Creates a model file in `data-store/models/`.

```bash
lyte generate model bloggerList
lyte generate model bloggerList -d blogger
```

### Generate Adapter

```bash
lyte generate adapter <adapter-name> [-d <folder>]
```

Creates an adapter file in `data-store/adapters/`.

```bash
lyte generate adapter bloggerList
lyte generate adapter bloggerList -d blogger
```

### Generate Serializer

```bash
lyte generate serializer <serializer-name> [-d <folder>]
```

Creates a serializer file in `data-store/serializers/`.

```bash
lyte generate serializer bloggerList
lyte generate serializer bloggerList -d blogger
```

### Generate Helper

```bash
lyte generate helper <helper-name> [-d <folder>]
```

**Naming rule:** Hyphens are **NOT allowed** in helper names. Use camelCase or PascalCase: `concatString`, `PrefixString`.

```bash
lyte generate helper concatString
lyte generate helper concatString -d utils
```

### Generate Mixin

```bash
lyte generate mixin <mixin-name> [-d <folder>]
```

Mixins share functions across components, routers, and data layers. Must be generated before registration.

```bash
lyte generate mixin menu-util
lyte generate mixin menu-util -d navigation
```

### Generate Theme

```bash
lyte generate theme <theme-name> [-d <folder>]
```

Generates `.less` theme files for every component in your project directory. Uses the Less library for theming.

```bash
lyte generate theme default
# Creates: css/themes/default/ with .less files for all components

lyte generate theme dark -d custom-themes
```

### Generate Test

```bash
lyte generate test <spec-name> [--unit-test | --functional-test]
```

| Option | Description |
|--------|-------------|
| `--unit-test` | Creates spec in `tests/unit_tests/` (default) |
| `--functional-test` | Creates spec in `tests/functional_tests/` |

```bash
lyte generate test todo-item.spec
lyte generate test todo-item.spec --unit-test
lyte generate test application-model.spec --functional-test
```

---

## lyte rename — Rename a Module

Renames all files and folders created by `lyte generate`.

```bash
lyte rename <module> <current-name> <new-name> [options]
```

| Parameter | Description |
|-----------|-------------|
| `module` | `component`, `route`, `model`, `helper`, `adapter`, `mixin`, `test` |
| `current-name` | Existing module name |
| `new-name` | Target module name |
| `options` | `-d <folder>` if module was created in a folder |

**Important:** If the module was created inside a folder with `-d`, you MUST specify the same `-d` option when renaming.

```bash
# Rename a component (with folder)
lyte rename component blogger-list blog-list -d blogger

# Rename a route
lyte rename route create blog

# Rename a route with path update (updates router.js)
lyte rename route create blog /bloglist
```

---

## lyte destroy — Delete a Module

Deletes all files and folders created by `lyte generate`.

```bash
lyte destroy <module> <name> [options]
```

**Routes:** Must specify the complete route name.

**Other modules:** Specify the module name. If created with `-d`, must specify the same folder.

```bash
# Destroy a route
lyte destroy route favourites

# Destroy a component (without folder)
lyte destroy component blogger-comp
# Removes: blogger-comp.js, blogger-comp.html, blogger-comp.css

# Destroy a component (with folder)
lyte destroy component blogger-comp -d blogger
```

---

## lyte build — Build the Application

Compiles all files and places them into the output folder (`/dist` by default).

```bash
lyte build [options]
```

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `--production` | String | — | Concatenate + minify all JS files |
| `--development` | String | `"development"` | Concatenate only (no minification) |
| `--watch` | String | `false` | Watch files and auto-rebuild on changes |

**Build process:**
1. Reads `build/build.js` for procedures and configuration
2. Compiles routes, models, components, helpers, mixins
3. If theming enabled, compiles `.less` files to `.css`
4. Places output in `/dist` folder (configurable)
5. Logs process in `log.txt`

```bash
lyte build                       # Development build
lyte build --watch               # Development with auto-rebuild
lyte build --production          # Production (minified) build
lyte build --production --watch  # Production with auto-rebuild
```

**Build configuration** is in `build/build.js` with two key functions:
- `configureFolders(options)` — define module paths and theming toggle
- `build(options, dependencies)` — define build pipeline steps

---

## lyte serve — Start Development Server

Starts the application on a local server.

```bash
lyte serve [options]
```

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `--port` | Number | `3000` | Port number for the server |

```bash
lyte serve                # Starts at http://localhost:3000
lyte serve --port=4000    # Starts at http://localhost:4000
```

---

## lyte replace — Find & Replace in Files

Replaces all occurrences of a string or regex pattern in a file.

```bash
lyte replace <pattern> <replacement> <filepath>
```

| Parameter | Type | Description |
|-----------|------|-------------|
| `pattern` | String | Plain string or regex pattern (as string) |
| `replacement` | String | Replacement text |
| `filepath` | String | File path **relative to the application** |

```bash
# Simple string replacement
lyte replace "welcome" "wel" components/javascript/welcome-comp.js

# Regex replacement (match email → replace with fixed email)
lyte replace "([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})" \
  "lyte-team@zohocorp.com" components/templates/blog-comp.html
```

---

## lyte migrate — Migrate Template Syntax

Migrates component templates from old template syntax to the new Lyte template syntax.

```bash
lyte migrate <target>
```

| Target | Behavior |
|--------|----------|
| `blog-list.html` | Migrates single file |
| `blog-list` | Migrates all templates in directory (or file if no dir) |
| `"*.html"` | Migrates all HTML templates in the templates folder |
| `blog/*.html` | Migrates all HTML templates in a subdirectory |
| `.` | Migrates all templates in the components folder |
| *(no argument)* | Same as `.` — all templates |

```bash
lyte migrate blog-list.html        # Single file
lyte migrate blog-list             # Directory or file
lyte migrate "*.html"              # All templates
lyte migrate blog/*.html           # Templates in blog/
lyte migrate .                     # All component templates
lyte migrate                       # All component templates
```

---

## lyte test — Run Tests

Runs test specs in your Lyte application.

```bash
lyte test [spec-names] [options]
```

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `--unit-test` | Flag | **default** | Run specs from `unit_tests/` only |
| `--functional-test` | Flag | — | Run specs from `functional_tests/` only |
| `--port` | Number | `3000` | Custom port for the test server |
| `--random` | Flag | `false` | Run specs in random order |
| `--browser` | String | `googlechrome` | Browser: `googlechrome`, `firefox`, `iexplore`, `safari` |
| `--headless` | Flag | — | Run in headless browser mode |
| `--keepAlive` | Boolean | `true` | `true`: each spec in separate tab. `false`: consolidated in one tab |

```bash
# Run all tests (unit + functional)
lyte test

# Run only unit tests
lyte test --unit-test

# Run only functional tests
lyte test --functional-test

# Run specific specs
lyte test lyte-button.spec
lyte test lyte-button.spec,lyte-alert.spec

# Specific specs with test type
lyte test lyte-button.spec,lyte-alert.spec --unit-test
lyte test lyte-app.spec --functional-test

# Run in Firefox headless
lyte test --browser=firefox --headless

# Run with custom port and random order
lyte test --port=4000 --random
```

---

## Command Cheat Sheet

### Full Project Workflow

```bash
# 1. Create project
lyte new my-app && cd my-app

# 2. Generate modules
lyte generate route dashboard /dashboard
lyte generate component dashboard-stats
lyte generate component dashboard-chart -d dashboard
lyte generate model analyticsData
lyte generate adapter analyticsData
lyte generate serializer analyticsData
lyte generate helper formatNumber
lyte generate mixin date-util

# 3. Enable theming & generate theme
# (edit build/build.js: options.theming = true)
lyte generate theme default

# 4. Generate tests
lyte generate test dashboard-stats.spec --unit-test
lyte generate test app-flow.spec --functional-test

# 5. Build & serve
lyte build --watch
lyte serve --port=4000

# 6. Run tests
lyte test --headless

# 7. Production build
lyte build --production
```
