# Lyte Addons Reference

Lyte addons are a mechanism for distributing reusable custom components across different Lyte projects. They are packaged as npm packages and can be installed, built, and served alongside your main application.

---

## Creating an Addon

### Generate Addon Scaffold

```bash
lyte new addon <addon-name>
```

**Important:** Addons MUST be created in a **new, separate directory** — never inside an existing Lyte application.

```bash
# Correct — create in a fresh directory
cd ~/projects
lyte new addon lyte-welcome-page

# Wrong — DO NOT create inside an existing app
cd ~/projects/my-app
lyte new addon lyte-welcome-page  # ✗ Never do this
```

---

## Addon File Structure

After running `lyte new addon`, the following structure is created:

```
lyte-welcome-page/
├── components/
│   ├── javascript/          # Component JS files
│   ├── templates/           # Component HTML templates
│   └── styles/              # Component CSS/Less files
├── build/
│   ├── build.js             # Build config (has extra `addon` key)
│   └── runscript.js         # Post-install script for consuming apps
│   └── *.json               # Optional JSON files for routes, models, etc.
├── testApp/                 # Full Lyte app for testing the addon
│   ├── build/
│   ├── components/
│   ├── routes/
│   ├── data-store/
│   └── router.js
├── .npmignore               # Files/folders to exclude from npm publish
└── package.json             # Package configuration
```

### Key Directories

| Directory | Purpose |
|-----------|---------|
| `components/` | The addon's reusable custom components. Generate with standard `lyte generate component` |
| `build/` | Build config and post-install script. `build.js` has an extra `addon` key with the addon name |
| `build/runscript.js` | Script that executes automatically when consumers `npm install` the addon |
| `testApp/` | A complete Lyte app used for testing the addon during development |
| `.npmignore` | Lists files/folders to exclude when publishing to npm |

---

## Addon package.json Configuration

The `package.json` for a Lyte addon has specific requirements:

### Required Dependencies

| Package | Purpose |
|---------|---------|
| `semver` | Version compatibility checking between addon and consuming app |
| `inquirer` | Interactive prompts for resolving version mismatches |

### Dependency Organization

| Key | Contains | Purpose |
|-----|----------|---------|
| `dependencies` | `semver`, `inquirer` | Always installed — needed for post-install checks |
| `devDependencies` | `lyte`, `lyte-ui-component`, `lyte-cli`, `eslint`, etc. | Development/client dependencies |
| `flatDependencies` | Array of package names | Client deps that should be flattened (not nested in node_modules) |

**Critical:** Dependencies that need to be available at the client level (not nested inside the addon's `node_modules`) must be listed in BOTH `devDependencies` AND `flatDependencies`.

### Example package.json

```json
{
    "name": "lyte-welcome-page",
    "version": "1.0.0",
    "scripts": {
        "postinstall": "node build/runscript.js $INIT_CWD"
    },
    "dependencies": {
        "semver": "7.3.2",
        "inquirer": "7.3.3"
    },
    "devDependencies": {
        "eslint": "^7.0.0",
        "lyte": "3.0.0",
        "lyte-ui-component": "2.2.14",
        "lyte-cli": "3.0.0"
    },
    "flatDependencies": [
        "lyte",
        "lyte-ui-component",
        "lyte-cli"
    ]
}
```

### Key Fields Explained

| Field | Description |
|-------|-------------|
| `scripts.postinstall` | Runs `build/runscript.js` after `npm install` to check version compatibility. `$INIT_CWD` is the consumer's working directory. |
| `flatDependencies` | Array of package names from `devDependencies` that should be installed at the root level (not nested) in the consuming app |

---

## Publishing Addons

Addons are published as standard npm packages to a registry.

### Publish

```bash
cd lyte-welcome-page
npm publish --registry http://cm-npmregistry
```

### Unpublish

```bash
cd lyte-welcome-page
npm unpublish --registry http://cm-npmregistry --force
```

---

## Building & Serving Addons (Development)

### Build

```bash
cd lyte-welcome-page
lyte build [options]
```

When you build an addon:
1. Both the addon components AND the `testApp` are compiled
2. Compiled addon output is placed under `addons/` folder in the `testApp`'s output directory

**Post-build structure:**

```
lyte-welcome-page/
├── components/
├── build/
├── testApp/
│   └── dist/                      # testApp output
│       ├── addons/
│       │   └── lyte-welcome-page/
│       │       └── components/
│       │           └── javascript/
│       │               └── welcome-page.js
│       ├── components/
│       │   └── javascript/
│       │       └── test-comp.js
│       ├── routes/
│       ├── data-store/
│       └── router.js
├── .npmignore
└── package.json
```

### Serve

```bash
cd lyte-welcome-page
lyte serve [options]
```

This serves the `testApp` for local development and testing.

---

## Using Addons in an Application

### Step 1: Install the Addon

```bash
cd my-lyte-app
npm install lyte-welcome-page --registry http://cm-npmregistry
```

**Or** add to `package.json` dependencies and run:

```bash
npm install --registry http://cm-npmregistry
```

### Version Compatibility

On installation, the addon's `postinstall` script runs and:
1. Checks version compatibility between addon dependencies and app dependencies
2. If there's a mismatch, prompts the developer (in development mode) to choose which version to install
3. The resolution is saved under the `resolution` key in the consuming app's `package.json`

**Important:** Always check in `package.json` with the `resolution` key to avoid mismatch issues in production.

### Step 2: Register the Addon

After successful installation, add the addon to your app's `package.json`:

```json
{
    "name": "lyte-sample-todo",
    "addons": [
        "lyte-welcome-page"
    ]
}
```

### Step 3: Build the App

```bash
lyte build
```

The compiled addon is placed inside the app's output folder under `addons/`:

```
lyte-sample-todo/
├── components/
├── build/
├── dist/                               # App output
│   ├── addons/
│   │   └── lyte-welcome-page/
│   │       └── components/
│   │           └── javascript/
│   │               └── welcome-page.js
│   ├── components/
│   │   └── javascript/
│   │       ├── todo-modal.js
│   │       └── todo-item.js
│   ├── routes/
│   │   ├── index.js
│   │   └── todo.js
│   └── router.js
├── routes/
├── router.js
└── package.json
```

---

## Addon Workflow Summary

```
┌─────────────────────────────────────────────────┐
│                  ADDON AUTHOR                    │
├─────────────────────────────────────────────────┤
│ 1. lyte new addon my-addon                      │
│ 2. cd my-addon                                  │
│ 3. lyte generate component my-widget            │
│ 4. (develop & test with testApp)                │
│ 5. lyte build && lyte serve (test locally)      │
│ 6. Configure package.json (flatDependencies)    │
│ 7. npm publish --registry <registry>            │
└──────────────────────┬──────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────┐
│                 APP CONSUMER                     │
├─────────────────────────────────────────────────┤
│ 1. npm install my-addon --registry <registry>   │
│ 2. Add "addons": ["my-addon"] to package.json   │
│ 3. lyte build                                   │
│ 4. Addon compiled → dist/addons/my-addon/       │
│ 5. Use <my-widget> in your app's templates      │
└─────────────────────────────────────────────────┘
```

---

## Troubleshooting

| Issue | Resolution |
|-------|-----------|
| Version mismatch on `npm install` | Resolve prompt choice, check in `package.json` with `resolution` key |
| Addon not building with app | Ensure addon is listed in `"addons"` array in app's `package.json` |
| Flat dependencies not available | Verify packages are in both `devDependencies` AND `flatDependencies` |
| Addon created inside existing app | Delete and recreate in a separate directory |
| `postinstall` script not running | Check `scripts.postinstall` points to `node build/runscript.js $INIT_CWD` |
