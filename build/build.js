/**
 * build.js — Lyte Build Configuration
 *
 * Activate once lyte-cli is installed:
 *   npm install -g @zoho/lyte-cli
 *
 * Then run:
 *   lyte build              — development build (concatenate JS)
 *   lyte build --production — production build (minify)
 *   lyte build --watch      — watch mode (auto-rebuild on changes)
 *
 * What lyte build does for this project:
 *   1. Compiles components/templates/*.html → _template strings in component JS files
 *   2. Generates _dynamicNodes arrays (enabling reactive {{ }} bindings)
 *   3. Concatenates all JS into dist/
 *   4. If theming: true, compiles css/themes/**\/*.less → CSS
 */

// Uncomment after installing lyte-cli:
//
// var buildUtils = require("../../node_modules/@zoho/lyte-cli/build/buildUtils");
//
// buildUtils.configureFolders({
//     routesPath:     "routes",
//     componentsPath: "components",
//     helpersPath:    "helpers",
//     mixinsPath:     "mixins",
//     dataPath:       "data-store",
//     cssPath:        "css",
//     distPath:       "dist",
//     theming:        false       // set true to enable Less theme compilation
// });
//
// buildUtils.build({}, []);
