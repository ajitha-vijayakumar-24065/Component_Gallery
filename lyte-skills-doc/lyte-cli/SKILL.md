---
name: lyte-cli
description: "How to use the Lyte CLI tool for scaffolding, building, serving, testing, and managing Lyte framework applications. Covers all lyte commands: lyte new (project creation), lyte generate (route, component, helper, mixin, model, adapter, serializer, theme, test), lyte rename, lyte destroy, lyte build (--production, --development, --watch), lyte serve (--port), lyte test (--unit-test, --functional-test, --headless, --browser), lyte replace, lyte migrate. Also covers Lyte Addons for distributing reusable components across projects (lyte new addon, addon file structure, package.json with flatDependencies, publishing via npm, installing/building addons in apps). Also covers Theme Configuration with Less-based theming (default compilation with less-min-conf.json, custom compilation with buildUtils.compileThemes, themeOptions for dynamic variables, theme watch mode). Use this skill whenever the user asks about creating a Lyte project, scaffolding modules, generating components/routes/models, building or serving a Lyte app, running tests, creating or consuming addons, configuring themes, Less compilation, build.js configuration, or any Lyte CLI workflow — even if they just say 'create a project', 'generate a component', 'build the app', 'add theming', 'create an addon', or 'run tests' in a Lyte context."
---

# Lyte CLI

Lyte CLI is the command-line toolchain for the Lyte framework. It provides scaffolding, code generation, building, serving, testing, and addon management for Lyte applications.

## Command Overview

| Command | Purpose | Syntax |
|---------|---------|--------|
| **new** | Create a project or addon | `lyte new <app-name>` / `lyte new addon <addon-name>` |
| **generate** | Scaffold a module | `lyte generate <module> <name> [options]` |
| **rename** | Rename a generated module | `lyte rename <module> <old> <new> [options]` |
| **destroy** | Delete a generated module | `lyte destroy <module> <name> [options]` |
| **build** | Compile application | `lyte build [--production\|--development] [--watch]` |
| **serve** | Start dev server | `lyte serve [--port=N]` |
| **test** | Run test specs | `lyte test [specs] [options]` |
| **replace** | Find & replace in files | `lyte replace <pattern> <replacement> <file>` |
| **migrate** | Migrate template syntax | `lyte migrate <file\|pattern>` |

## Generatable Modules

| Module | Command | Naming Rules | Generated Files |
|--------|---------|-------------|-----------------|
| **route** | `lyte generate route <name> [path]` | Any name | `routes/<name>.js` + router.js entry |
| **component** | `lyte generate component <name> [-d folder]` | Must have hyphen (W3C) | `.js` + `.html` + `.css` (or `.less` if theming) |
| **model** | `lyte generate model <name> [-d folder]` | Any name | `data-store/models/<name>.js` |
| **adapter** | `lyte generate adapter <name> [-d folder]` | Any name | `data-store/adapters/<name>.js` |
| **serializer** | `lyte generate serializer <name> [-d folder]` | Any name | `data-store/serializers/<name>.js` |
| **helper** | `lyte generate helper <name> [-d folder]` | No hyphens (use camelCase) | `helpers/<name>.js` |
| **mixin** | `lyte generate mixin <name> [-d folder]` | Any name | `mixins/<name>.js` |
| **theme** | `lyte generate theme <name> [-d folder]` | Any name | `.less` files for all components |
| **test** | `lyte generate test <name>.spec [--unit-test\|--functional-test]` | `.spec` suffix | `tests/unit_tests/` or `functional_tests/` |

All modules accept `-d <folder>` to create inside a subdirectory relative to the module's default path.

## Default Project Structure

```
my-app/
├── build/
│   ├── build.js              # Build configuration
│   └── less-min-conf.json    # Theme compilation config (optional)
├── components/
│   ├── javascript/           # Component JS files
│   ├── templates/            # Component HTML templates
│   └── styles/               # Component CSS/Less files
├── routes/                   # Route handler files
├── data-store/
│   ├── models/               # Data models
│   ├── adapters/             # API adapters
│   └── serializers/          # Data serializers
├── helpers/                  # Template helpers
├── mixins/                   # Shared mixins
├── css/
│   ├── themes/               # Theme .less files (by theme name)
│   └── styles/               # Shared style .less files
├── tests/
│   ├── unit_tests/           # Unit test specs
│   └── functional_tests/     # Functional test specs
├── dist/                     # Build output (default)
├── router.js                 # Route configuration
├── bower.json                # Lyte dependencies
└── package.json              # npm/project config
```

## Build Modes

| Mode | Flag | Behavior |
|------|------|----------|
| Development | `--development` (default) | Concatenate JS files only |
| Production | `--production` | Concatenate + minify JS files |
| Watch | `--watch` | Auto-rebuild on file changes |

Build is configured via `build/build.js` which defines `configureFolders()` (module paths, theming toggle) and `build()` (build pipeline steps).

## Three Major Topic Areas

For in-depth documentation on each area, read the appropriate reference file:

- **CLI Commands**: Read `references/commands.md` — full syntax, options, and examples for every `lyte` command (new, generate, rename, destroy, build, serve, test, replace, migrate)
- **Addons**: Read `references/addons.md` — creating reusable addon packages, file structure, package.json configuration, publishing via npm, installing and building addons inside consuming apps
- **Theme Configuration**: Read `references/theme-config.md` — Less-based theming setup, folder structure, default compilation with `less-min-conf.json`, custom compilation with `buildUtils.compileThemes()`, dynamic theme variables, watch mode for themes

## Quick Examples

### Start a New Project

```bash
lyte new blog-app
cd blog-app
lyte generate route index /
lyte generate component blog-post
lyte build
lyte serve
# App running at http://localhost:3000
```

### Generate Common Modules

```bash
# Component (must have hyphen per W3C Custom Elements spec)
lyte generate component user-profile -d users

# Route with custom path and query params
lyte generate route favourites /blog/favourites?review=true

# Model + adapter + serializer for data layer
lyte generate model blogPost
lyte generate adapter blogPost
lyte generate serializer blogPost

# Helper (no hyphens — use camelCase)
lyte generate helper formatDate

# Mixin for shared logic
lyte generate mixin auth-util

# Test spec
lyte generate test blog-post.spec --unit-test
```

### Build for Production

```bash
lyte build --production        # Concatenate + minify
lyte build --production --watch # Production with auto-rebuild
```

### Create and Use an Addon

```bash
# Create addon (in a separate directory, NOT inside an app)
lyte new addon lyte-welcome-page
cd lyte-welcome-page
lyte generate component welcome-hero
lyte build
npm publish --registry http://cm-npmregistry

# In the consuming app:
npm install lyte-welcome-page --registry http://cm-npmregistry
# Add to package.json: "addons": ["lyte-welcome-page"]
lyte build
```

### Enable Theming

```js
// build/build.js
configureFolders: function(options) {
  options.theming = true;  // Enables Less compilation & .less generation
}
```

```bash
lyte generate theme default     # Creates .less files for all components
lyte build                      # Compiles .less → .css during build
```

## Key Rules & Gotchas

| Rule | Details |
|------|---------|
| Component names MUST have a hyphen | W3C Custom Elements spec: `blog-post` OK, `blogpost` NOT OK |
| Helper names MUST NOT have hyphens | Use camelCase: `formatDate` OK, `format-date` NOT OK |
| `-d` folder is relative | Always relative to the module's default path |
| Route paths are relative | Defined relative to parent route |
| `lyte rename`/`destroy` need `-d` | If module was created with `-d`, must specify same folder |
| Build output defaults to `/dist` | Configurable in build.js |
| Addons must be separate directories | Never create inside an existing Lyte app |
| Addons need `flatDependencies` | Client deps go in `devDependencies` + `flatDependencies` array |
| Theme files are `.less` (Less library) | Compiled via Lessc compiler during build |
