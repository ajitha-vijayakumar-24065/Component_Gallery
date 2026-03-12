# Theme Configuration Reference

Lyte supports component theming using the **Less** CSS preprocessor. Themes are compiled from `.less` files into `.css` during the build process. There are two compilation strategies: default (automatic during build) and custom (manual with `compileThemes` utility).

---

## Theme Folder Structure

```
css/
├── themes/
│   └── default/
│       └── welcome-comp.styles.less    # Theme-specific overrides
└── styles/
    └── welcome-comp.less               # Base component styles
```

| Folder | Purpose |
|--------|---------|
| `css/themes/<theme-name>/` | Theme-specific Less files (per-component overrides) |
| `css/styles/` | Shared/base Less files (global variables, mixins, base styles) |

---

## Configuring the Theme Path

Lyte CLI searches for theme files from the base path defined in the `configureFolders` function of `build/build.js`, under the `themes` key. The default base path is `css`.

```js
// build/build.js
configureFolders: function(options) {
    var folders = {
        routes:      'routes',
        components:  'components',
        adapters:    path.join('data-store', 'adapters'),
        models:      path.join('data-store', 'models'),
        themes:      path.join('css')           // ← Theme base path
    };
}
```

The path is always **relative to the application root**.

---

## Compilation Strategies

### Strategy 1: Default Compilation

Default compilation runs **automatically during `lyte build`**. This is the simplest setup.

#### Step 1 — Enable Theming

Set `options.theming = true` in the `configureFolders` function:

```js
// build/build.js
configureFolders: function(options) {
    options.theming = true;    // Enables Less compilation during build
    // ...
}
```

**Side effect:** When theming is enabled, `lyte generate component` creates `.less` files in the theme folder instead of `.css` in `components/styles/`.

```bash
# Without theming → components/styles/my-comp.css
# With theming    → css/styles/my-comp.less (or css/themes/<theme>/my-comp.less)
```

#### Step 2 — Create Less Compilation Config

Add `less-min-conf.json` in the `build/` directory. This file maps output CSS filenames to their source Less files:

```json
{
    "lyte-ui-accordion.css": [
        "styles/global.less",
        "styles/accordion.less"
    ],
    "lyte-ui-alert.css": [
        "styles/global.less",
        "styles/alert.less"
    ],
    "lyte-ui-button.css": [
        "styles/global.less",
        "styles/button.less"
    ]
}
```

**How it works:**
1. Each key is the **output CSS filename**
2. Each value is an **array of source Less files** (resolved from the theme base path)
3. During build, the Less compiler reads these files, compiles them, and outputs the CSS files into the themes output folder

**Pattern:** Typically each output CSS file includes a shared `global.less` (with variables, mixins) plus the component-specific `.less` file.

#### Step 3 — Dynamic Theme Variables (Optional)

Pass dynamic values to Less variables using `themeOptions`:

```js
// build/build.js
configureFolders: function(options) {
    options.theming = true;
    options.themeOptions = {
        globalVars: {
            themeName: "night"       // Available as @themeName in .less files
        }
    };
}
```

In your Less files you can reference these:

```less
// styles/global.less
@primaryColor: if(@themeName = "night", #1a1a2e, #ffffff);
@textColor:    if(@themeName = "night", #e0e0e0, #333333);

.component-base {
    background-color: @primaryColor;
    color: @textColor;
}
```

---

### Strategy 2: Custom Compilation

Custom compilation gives you full control using the `buildUtils.compileThemes()` utility. This is ideal for compiling **multiple themes** with different configurations in a single build.

#### Step 1 — Disable Default Theming

Set `options.theming = false` (or omit it) to prevent double compilation:

```js
// build/build.js
configureFolders: function(options) {
    options.theming = false;   // Disable default Less compilation
}
```

#### Step 2 — Call compileThemes in Build Function

Add `compileThemes` calls **after** `buildUtils.init()` in the `build` function:

```js
// build/build.js
build: async function(options, dependencies) {
    await buildUtils.init(options);

    // Compile "light" theme
    await buildUtils.compileThemes({
        src: [
            'css/styles/global.less',
            'css/themes/light/variables.less',
            'css/themes/light/components.less'
        ],
        dist: 'dist/css/theme-light.css',
        themeOptions: {
            globalVars: {
                themeName: 'light'
            }
        }
    });

    // Compile "dark" theme
    await buildUtils.compileThemes({
        src: [
            'css/styles/global.less',
            'css/themes/dark/variables.less',
            'css/themes/dark/components.less'
        ],
        dist: 'dist/css/theme-dark.css',
        themeOptions: {
            globalVars: {
                themeName: 'dark'
            }
        }
    });

    // Continue with normal build
    await buildUtils.build([
        'copyAppDir', 'routes', 'components',
        'models', 'helpers', 'mixins'
    ]);
}
```

#### compileThemes() API

```js
await buildUtils.compileThemes({
    src:          Array,    // Array of source .less file paths
    dist:         String,   // Output CSS file path
    themeOptions: Object    // Options passed to the Less compiler
});
```

| Parameter | Type | Description |
|-----------|------|-------------|
| `src` | `Array<String>` | Ordered list of `.less` source files to compile together |
| `dist` | `String` | Destination path for the compiled CSS output |
| `themeOptions` | `Object` | Less compiler options (e.g., `globalVars`, `modifyVars`, plugins) |

**themeOptions** supports all options provided by the [Less compiler](http://lesscss.org/usage/#less-options):

| Option | Type | Description |
|--------|------|-------------|
| `globalVars` | `Object` | Variables available in every Less file |
| `modifyVars` | `Object` | Variables that override definitions in Less files |
| `paths` | `Array` | Additional search paths for `@import` |
| `compress` | `Boolean` | Minify the CSS output |
| `sourceMap` | `Object/Boolean` | Generate source maps |

---

## Enabling Watch for Custom Themes

By default, custom themes compiled via `compileThemes` are **NOT watched** for changes. To enable file watching, set `options.theming = true` **after** the `buildUtils.build()` call:

```js
// build/build.js
build: async function(options, dependencies) {
    await buildUtils.init(options);

    // Custom theme compilations
    await buildUtils.compileThemes({ /* light theme */ });
    await buildUtils.compileThemes({ /* dark theme */ });

    // Standard build
    await buildUtils.build([
        'copyAppDir', 'routes', 'components',
        'models', 'helpers', 'mixins'
    ]);

    // Enable theme watch AFTER build
    options.theming = true;
}
```

This ensures:
1. Custom compilation runs first (not duplicated by default compilation)
2. After build completes, file watching is enabled for Less files
3. Changes to `.less` files trigger recompilation

---

## Complete Theming Workflow

### Single Theme (Default Compilation)

```bash
# 1. Enable theming in build.js
#    options.theming = true

# 2. Generate a theme
lyte generate theme default

# 3. Create less-min-conf.json mapping
#    build/less-min-conf.json

# 4. Build — Less compiles automatically
lyte build
```

### Multiple Themes (Custom Compilation)

```bash
# 1. Disable default theming
#    options.theming = false (in configureFolders)

# 2. Create theme directories
mkdir -p css/themes/light css/themes/dark

# 3. Write Less files for each theme with shared global.less

# 4. Add compileThemes calls in build.js build function

# 5. Build — custom themes compile via compileThemes
lyte build
```

### Theme Generation with Components

```bash
# When theming is enabled, new components get .less files automatically
lyte generate component data-grid
# Creates:
#   components/javascript/data-grid.js
#   components/templates/data-grid.html
#   css/themes/<theme>/data-grid.styles.less    (NOT components/styles/data-grid.css)
```

---

## Comparison: Default vs Custom Compilation

| Aspect | Default | Custom |
|--------|---------|--------|
| **Setup** | `options.theming = true` + `less-min-conf.json` | `compileThemes()` calls in build function |
| **When it runs** | Automatically during `lyte build` | Manually in build function |
| **Multiple themes** | Single theme at a time | Multiple themes in one build |
| **Dynamic vars** | Via `options.themeOptions.globalVars` | Per-call `themeOptions.globalVars` |
| **Watch support** | Automatic | Must add `options.theming = true` after `buildUtils.build()` |
| **Config file** | `build/less-min-conf.json` required | No JSON config needed |
| **Best for** | Simple single-theme apps | Multi-theme apps, advanced pipelines |
