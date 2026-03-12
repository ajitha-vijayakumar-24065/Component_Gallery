/**
 * @component component-gallery
 * @version 2.0.0
 *
 * 3-panel interactive Component Gallery.
 *
 * Left  panel : lyte-accordion sidebar driven by config.routes
 * Center top  : Read-only code editor showing live reconstructed sampleCode
 * Center bottom: Live preview — trigger button fires the actual utility fn
 * Right panel : Editable props — lyte-input / lyte-checkbox (switch) /
 *               lyte-dropdown / read-only <pre> for callbacks / textarea for JSON
 *
 * Template source: components/templates/component-gallery.html
 * Styles:          components/styles/component-gallery.css
 *
 * To add a new component:
 *   1. Create configs/utilsNewComponent.js following the same schema
 *   2. Add <script src="./configs/utilsNewComponent.js"> to index.html
 *   3. Register the global variable in loadAllConfigs() below
 */

Lyte.Component.register("component-gallery", {
    data: function () {
        return {};
    },
    didConnect: function () {
        /* Instance-level state */
        this.GalleryRegistry = [];
        this.ActiveConfig    = null;
        this.ActiveMethod    = null;
        this.LiveArgs        = {};

        this.loadAllConfigs();
        this.buildSidebar();
    },

    /* ─────────────────────────────────────────────────────────────────
       4a. loadAllConfigs()
       Collects globally registered config objects into GalleryRegistry.
       Add new config variable names here as they are created.
    ───────────────────────────────────────────────────────────────── */

    loadAllConfigs: function () {
        if (window.utilsCustomAlert) {
            this.GalleryRegistry.push(window.utilsCustomAlert);
        }
        if (window.utilsCustomMessage) {
            this.GalleryRegistry.push(window.utilsCustomMessage);
        }
        /* Add more configs here:
           if (window.utilsNewComponent) this.GalleryRegistry.push(window.utilsNewComponent); */
    },

    /* ─────────────────────────────────────────────────────────────────
       4b. buildSidebar()
       Creates one lyte-accordion per config. Each route inside a config
       becomes one accordion item; children become clickable method rows.
    ───────────────────────────────────────────────────────────────── */

    buildSidebar: function () {
        var self    = this;
        var sidebar = this.$node.querySelector('#cg-sidebar');
        if (!sidebar) return;

        this.GalleryRegistry.forEach(function (config, configIndex) {
            var accordion = document.createElement('lyte-accordion');
            accordion.setAttribute('lt-prop-exclusive', 'false');
            accordion.setAttribute('lt-prop-duration',  '0.2s');

            /*
             * lyte-accordion requires items to be wrapped in a
             * <template is="registerYield" yield-name="yield"> so that Lyte's
             * yield-projection mechanism moves them into the internal <lyte-yield>.
             * Without this, items stay as direct children of lyte-accordion and
             * findProperParentS() never hits a LYTE-YIELD boundary, causing the
             * global click handler to discard every click.
             */
            var tmpl = document.createElement('template');
            tmpl.setAttribute('is', 'registerYield');
            tmpl.setAttribute('yield-name', 'yield');

            config.routes.forEach(function (route, routeIndex) {
                var item   = document.createElement('lyte-accordion-item');
                /* Pre-mark the first item of the first accordion as active so writeHeights() keeps it open */
                if (configIndex === 0 && routeIndex === 0) { item.classList.add('lyteAccordionActive'); }
                var header = document.createElement('lyte-accordion-header');

                /* Use the config title when there is only one route group,
                   otherwise use the route name for disambiguation. */
                header.textContent = (config.routes.length === 1)
                    ? config.meta.title
                    : route.Name;

                var body = document.createElement('lyte-accordion-body');

                route.children.forEach(function (child) {
                    var method = null;
                    for (var i = 0; i < config.methods.length; i++) {
                        if (config.methods[i].name === child.Name) {
                            method = config.methods[i];
                            break;
                        }
                    }
                    if (!method) return;

                    var btn = document.createElement('div');
                    btn.className = 'cg-method-btn';
                    btn.textContent = method.signature;
                    btn.setAttribute('tabindex', '0');
                    btn.setAttribute('role', 'button');
                    /* Store method name for event delegation after projection */
                    btn.setAttribute('data-method-name', method.name);

                    body.appendChild(btn);
                });

                item.appendChild(header);
                item.appendChild(body);
                /* Items go into the template's DocumentFragment, not directly
                   into the accordion.  Lyte reads this on connectedCallback and
                   projects the content into the accordion's <lyte-yield>. */
                tmpl.content.appendChild(item);
            });

            accordion.appendChild(tmpl);
            sidebar.appendChild(accordion);

            /*
             * Items are now live in the DOM (inside lyte-yield).
             * Attach click handlers via event delegation on the accordion so
             * we don't depend on querying a DocumentFragment.
             */
            accordion.addEventListener('click', function (e) {
                var target = e.target;
                while (target && target !== accordion) {
                    if (target.classList && target.classList.contains('cg-method-btn')) {
                        break;
                    }
                    target = target.parentNode;
                }
                if (!target || !target.classList || !target.classList.contains('cg-method-btn')) {
                    return;
                }

                var methodName = target.getAttribute('data-method-name');
                var method = null;
                for (var i = 0; i < config.methods.length; i++) {
                    if (config.methods[i].name === methodName) {
                        method = config.methods[i];
                        break;
                    }
                }
                if (!method) return;

                self.loadMethod(config, method);
                sidebar.querySelectorAll('.cg-method-btn').forEach(function (x) {
                    x.classList.remove('cg-method-btn--active');
                });
                target.classList.add('cg-method-btn--active');
            });

            accordion.addEventListener('keydown', function (e) {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                var target = e.target;
                if (target && target.classList && target.classList.contains('cg-method-btn')) {
                    e.preventDefault();
                    target.click();
                }
            });

            /* Auto-select the first method once the accordion component is ready.
               Only done for the first config — subsequent accordions stay closed. */
            if (configIndex !== 0) { return; }
            (function waitAndOpen(acc, cfg, attempts) {
                if (acc.component) {
                    setTimeout(function () {
                        var firstBtn = acc.querySelector('.cg-method-btn');
                        if (firstBtn) {
                            sidebar.querySelectorAll('.cg-method-btn').forEach(function (x) {
                                x.classList.remove('cg-method-btn--active');
                            });
                            firstBtn.classList.add('cg-method-btn--active');

                            var firstName = firstBtn.getAttribute('data-method-name');
                            var firstMethod = null;
                            for (var mi = 0; mi < cfg.methods.length; mi++) {
                                if (cfg.methods[mi].name === firstName) {
                                    firstMethod = cfg.methods[mi];
                                    break;
                                }
                            }
                            if (firstMethod) { self.loadMethod(cfg, firstMethod); }
                        }
                    }, 50);
                } else if (attempts < 20) {
                    setTimeout(function () { waitAndOpen(acc, cfg, attempts + 1); }, 100);
                }
            })(accordion, config, 0);
        });
    },

    /* ─────────────────────────────────────────────────────────────────
       4c. loadMethod(config, method)
       Called when the user selects a method subdivision in the sidebar.
    ───────────────────────────────────────────────────────────────── */

    loadMethod: function (config, method) {
        this.ActiveConfig = config;
        this.ActiveMethod = method;

        /* Deep-copy defaultArgs, excluding code-type props from LiveArgs */
        var schema   = method.propSchema  || {};
        var defaults = method.defaultArgs || {};
        var live     = {};
        Object.keys(defaults).forEach(function (k) {
            if (!schema[k] || schema[k].type !== 'code') {
                live[k] = defaults[k];
            }
        });
        this.LiveArgs = live;

        this.updateCodeEditor();

        var descEl = this.$node.querySelector('#cg-method-desc');
        if (descEl) { descEl.textContent = method.description || ''; }

        var noteEl = this.$node.querySelector('#cg-preview-note');
        if (noteEl) { noteEl.textContent = config.meta.note || ''; }

        this.buildPreviewArea(method);
        this.buildPropsPanel(schema, defaults);
    },

    /* ─────────────────────────────────────────────────────────────────
       Preview area — renders the trigger button(s)
    ───────────────────────────────────────────────────────────────── */

    buildPreviewArea: function (method) {
        var self        = this;
        var previewArea = this.$node.querySelector('#cg-preview-area');
        if (!previewArea) return;

        previewArea.innerHTML = '';

        if (method.showButton && method.buttons && method.buttons.length) {
            method.buttons.forEach(function (btnDef) {
                var btn = document.createElement('button');
                btn.className   = 'cg-trigger-btn';
                btn.textContent = btnDef.name;
                btn.addEventListener('click', function () { self.triggerPreview(); });
                previewArea.appendChild(btn);
            });
        }
    },

    /* ─────────────────────────────────────────────────────────────────
       4d. buildPropsPanel(propSchema, defaultArgs)
       Renders the right panel with one input widget per prop.
    ───────────────────────────────────────────────────────────────── */

    buildPropsPanel: function (propSchema, defaultArgs) {
        var self  = this;
        var panel = this.$node.querySelector('#cg-props-panel');
        if (!panel) return;

        /* Remove previous prop fields but keep the panel-label */
        panel.querySelectorAll('.cg-prop-field, .cg-props-empty').forEach(function (el) {
            el.remove();
        });

        var keys = Object.keys(propSchema || {});

        if (!keys.length) {
            var empty = document.createElement('p');
            empty.className   = 'cg-props-empty';
            empty.textContent = 'No editable properties for this method.';
            panel.appendChild(empty);
            return;
        }

        keys.forEach(function (key) {
            var schemaDef  = propSchema[key];
            var currentVal = (defaultArgs && defaultArgs[key] !== undefined)
                ? defaultArgs[key]
                : '';

            var field = document.createElement('div');
            field.className = 'cg-prop-field';

            var label = document.createElement('div');
            label.className   = 'cg-prop-label';
            label.textContent = key;

            /* Add type badge */
            var badge = document.createElement('span');
            badge.className   = 'cg-type-badge';
            badge.textContent = schemaDef.type || '';
            label.appendChild(badge);

            field.appendChild(label);

            /* ── string → lyte-input ────────────────────────────── */
            if (schemaDef.type === 'string') {
                var input = document.createElement('lyte-input');
                input.setAttribute('lt-prop-type',        'text');
                input.setAttribute('lt-prop-value',       currentVal || '');
                input.setAttribute('lt-prop-placeholder', 'Enter ' + key);
                input.classList.add('cg-lyte-input');

                /* Capture native input events that bubble through Lyte's light DOM */
                input.addEventListener('input', function (e) {
                    self.onArgChange(key, e.target.value);
                }, true /* capture — fires before Lyte's own handler */);

                field.appendChild(input);

            /* ── boolean → lyte-checkbox (switch) ──────────────── */
            } else if (schemaDef.type === 'boolean') {
                var cb = document.createElement('lyte-checkbox');
                cb.setAttribute('lt-prop-type',  'switch');
                cb.setAttribute('lt-prop-label', key);
                if (currentVal) { cb.setAttribute('lt-prop-checked', 'true'); }
                cb.classList.add('cg-lyte-checkbox');

                /* lyte-checkbox dispatches a 'checkboxchange' DOM event */
                cb.addEventListener('checkboxchange', function () {
                    /* Read the updated boolean state via getData if available */
                    var checked;
                    try {
                        checked = (typeof cb.getData === 'function')
                            ? cb.getData('ltPropChecked')
                            : (cb.getAttribute('lt-prop-checked') === 'true');
                    } catch (e) {
                        checked = false;
                    }
                    self.onArgChange(key, !!checked);
                });

                /* Also ensure the initial state is applied once upgraded */
                setTimeout(function () {
                    if (typeof cb.ltProp === 'function') {
                        cb.ltProp('checked', !!currentVal);
                    }
                }, 150);

                field.appendChild(cb);

            /* ── enum → lyte-dropdown ───────────────────────────── */
            } else if (schemaDef.type === 'enum') {
                var options = (schemaDef.options || []).map(function (o) {
                    return { id: o, name: o };
                });
                var dd = document.createElement('lyte-dropdown');
                dd.setAttribute('lt-prop-options',      JSON.stringify(options));
                dd.setAttribute('lt-prop-user-value',   'name');
                dd.setAttribute('lt-prop-system-value', 'id');
                dd.setAttribute('lt-prop-selected',     currentVal || (schemaDef.options && schemaDef.options[0]) || '');
                dd.setAttribute('lt-prop-freeze',       'false');
                dd.classList.add('cg-lyte-dropdown');
                if (schemaDef.disabled) { dd.classList.add('cg-lyte-dropdown--disabled'); }

                /* Detect selection using MutationObserver on lyte-drop-box.
                   Watch for the panel toggling open → hidden, which means
                   the user made a selection and the dropdown closed. */
                (function (ddEl, propKey) {
                    var wasOpen = false;

                    function attach() {
                        var dropBox = ddEl.querySelector('lyte-drop-box');
                        if (!dropBox) { requestAnimationFrame(attach); return; }

                        new MutationObserver(function (mutations) {
                            mutations.forEach(function (m) {
                                if (m.attributeName === 'class') {
                                    var hidden = dropBox.classList.contains('lyteDropdownHidden');
                                    if (!hidden) {
                                        wasOpen = true;
                                    } else if (wasOpen) {
                                        wasOpen = false;
                                        setTimeout(function () {
                                            var sel = null;
                                            try {
                                                sel = typeof ddEl.getData === 'function'
                                                    ? ddEl.getData('ltPropSelected') : null;
                                            } catch (e) { /* ignore */ }
                                            if (sel !== null && sel !== undefined && sel !== '') {
                                                self.onArgChange(propKey, sel);
                                            }
                                        }, 50);
                                    }
                                }
                            });
                        }).observe(dropBox, { attributes: true, attributeFilter: ['class'] });
                    }
                    attach();
                }(dd, key));

                field.appendChild(dd);

            /* ── code → read-only <pre> ─────────────────────────── */
            } else if (schemaDef.type === 'code') {
                var pre = document.createElement('pre');
                pre.className   = 'cg-prop-readonly';
                pre.textContent = '() => { console.log(\'' + key + '\'); }';

                var note = document.createElement('div');
                note.className   = 'cg-prop-readonly-note';
                note.textContent = '(read-only — callback)';

                field.appendChild(pre);
                field.appendChild(note);

            /* ── json → <textarea> ──────────────────────────────── */
            } else if (schemaDef.type === 'json') {
                var textarea = document.createElement('textarea');
                textarea.className = 'cg-prop-textarea';
                textarea.rows = 5;
                try {
                    textarea.value = JSON.stringify(currentVal, null, 2);
                } catch (e) {
                    textarea.value = String(currentVal || '');
                }

                textarea.addEventListener('input', function () {
                    try {
                        var parsed = JSON.parse(textarea.value);
                        textarea.classList.remove('cg-prop-textarea--error');
                        self.onArgChange(key, parsed);
                    } catch (e) {
                        textarea.classList.add('cg-prop-textarea--error');
                    }
                });

                field.appendChild(textarea);
            }

            panel.appendChild(field);
        });
    },

    /* ─────────────────────────────────────────────────────────────────
       4e. onArgChange(key, newValue)
       Updates LiveArgs and refreshes the code editor in real time.
       Does NOT re-trigger the preview automatically.
    ───────────────────────────────────────────────────────────────── */

    onArgChange: function (key, newValue) {
        this.LiveArgs[key] = newValue;
        this.updateCodeEditor();
    },

    /* ─────────────────────────────────────────────────────────────────
       Helper — extract function name from sampleCode string
       e.g. "_unixUtils.showCustomAlert({...})" → "_unixUtils.showCustomAlert"
    ───────────────────────────────────────────────────────────────── */

    extractFunctionName: function (sampleCode) {
        var match = sampleCode && sampleCode.match(/^([\w.]+)\s*\(/);
        return match ? match[1] : '_unixUtils.showCustomAlert';
    },

    /* ─────────────────────────────────────────────────────────────────
       4f. updateCodeEditor()
       Reconstructs the function call string from LiveArgs and writes
       it to the code editor <pre>. Code-type (callback) props are
       rendered as arrow-function stubs.
    ───────────────────────────────────────────────────────────────── */

    updateCodeEditor: function () {
        if (!this.ActiveMethod) return;

        var fnName = this.extractFunctionName(this.ActiveMethod.sampleCode);
        var schema = this.ActiveMethod.propSchema || {};

        var lines = Object.keys(this.LiveArgs).map(function (k) {
            var v = this.LiveArgs[k];
            /* JSON.stringify with 2-space indent; re-indent continuation lines */
            var valStr = JSON.stringify(v, null, 2).replace(/\n/g, '\n    ');
            return '    ' + k + ': ' + valStr;
        }, this);

        /* Append read-only callback stubs at the end */
        Object.keys(schema).forEach(function (k) {
            if (schema[k].type === 'code') {
                lines.push('    ' + k + ': () => { /* ... */ }');
            }
        });

        var newCode;
        if (this.ActiveConfig.argsStyle === 'positional' && this.ActiveConfig.argsOrder) {
            var positionalParts = [];
            var argsOrder = this.ActiveConfig.argsOrder;
            for (var pi = 0; pi < argsOrder.length; pi++) {
                positionalParts.push(JSON.stringify(this.LiveArgs[argsOrder[pi]]));
            }
            newCode = fnName + '(' + positionalParts.join(', ') + ');';
        } else {
            newCode = fnName + '({\n' + lines.join(',\n') + '\n});';
        }

        var editorEl = this.$node.querySelector('#cg-code-editor');
        if (editorEl) { editorEl.textContent = newCode; }
    },

    /* ─────────────────────────────────────────────────────────────────
       4g. triggerPreview()
       Builds the final args object (substituting console.log stubs for
       callback props) and calls the actual utility function.
    ───────────────────────────────────────────────────────────────── */

    triggerPreview: function () {
        if (!this.ActiveMethod || !this.ActiveConfig) return;

        var fnArgs = {};
        Object.keys(this.LiveArgs).forEach(function (k) {
            fnArgs[k] = this.LiveArgs[k];
        }, this);

        /* Re-attach console.log stubs for all code-type props */
        var schema = this.ActiveMethod.propSchema || {};
        Object.keys(schema).forEach(function (k) {
            if (schema[k].type === 'code') {
                fnArgs[k] = (function (propKey) {
                    return function () {
                        console.log('[Gallery] ' + propKey + ' fired', arguments);
                    };
                }(k));
            }
        });

        /* Resolve the function reference from its dotted name */
        var fnName = this.extractFunctionName(this.ActiveMethod.sampleCode);
        var parts  = fnName.split('.');
        var fn     = window;
        for (var i = 0; i < parts.length; i++) {
            fn = fn ? fn[parts[i]] : null;
        }

        if (typeof fn === 'function') {
            try {
                /* Positional-argument configs pass args as separate params */
                if (this.ActiveConfig.argsStyle === 'positional' && this.ActiveConfig.argsOrder) {
                    var positionalArgs = this.ActiveConfig.argsOrder.map(function (k) {
                        return fnArgs[k];
                    });
                    fn.apply(null, positionalArgs);
                } else {
                    fn(fnArgs);
                }
            } catch (e) {
                console.error('[Gallery] triggerPreview error:', e);
            }
        } else {
            console.warn('[Gallery] Function not found:', fnName);
        }
    }

});
