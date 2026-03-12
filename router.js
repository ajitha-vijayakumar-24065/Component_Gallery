/**
 * router.js — Lyte Router Configuration
 *
 * Requires: bower_components/lyte/router/lyte-r.js loaded before this file.
 *
 * History mode: any non-"html5" value enables hash-based routing.
 * Hash mode works with `python3 -m http.server` — no server rewrite rules needed.
 *
 * Routes:
 *   /   →  "index"  →  renders <component-gallery> into #lyte-app
 *
 * To add more routes:
 *   1. Add this.route("my-page", { path: "/my-page" }); inside configureRoutes
 *   2. Create routes/my-page.js via: lyte generate route my-page /my-page
 *   3. Register the handler: Lyte.Router.registerRoute("my-page", { ... })
 */

Lyte.Router.configureDefaults({
    history: "hash"          /* hash mode: URLs use #/ fragment */
});

Lyte.Router.configureRoutes(function() {
    this.route("index", { path: "/" });
});

Lyte.Router.registerRoute("index", {
    renderTemplate: function() {
        /**
         * Return an object with outlet (CSS selector) and component (tag name).
         * The router creates the element, appends it to the outlet, and calls
         * setData() on it with the route model (none here).
         */
        return {
            outlet: "#lyte-app",
            component: "component-gallery"
        };
    }
});
