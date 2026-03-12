/**
 * _unixUtils.js — Utility wrapper for Lyte UI components
 *
 * Exposes window._unixUtils with helper methods that drive
 * underlying lyte-alert elements programmatically.
 *
 * Requires lyte-alert.js, lyte-button.js, and lyte-wormhole.js to be
 * loaded before this file is executed.
 */

(function (global) {
    'use strict';

    /**
     * Lazily fetch (or create) the persistent <lyte-alert> host element.
     * Re-using one element avoids multiple overlapping wormhole portals.
     */
    function getAlertEl() {
        var el = document.getElementById('gallery-alert-host');
        if (!el) {
            el = document.createElement('lyte-alert');
            el.id = 'gallery-alert-host';
            document.body.appendChild(el);
        }
        return el;
    }

    /**
     * Wait until the Lyte component has upgraded (i.e. ltProp is available)
     * then run the callback.
     */
    function whenReady(el, cb, retries) {
        if (typeof el.ltProp === 'function') {
            cb(el);
        } else if ((retries || 0) < 30) {
            setTimeout(function () { whenReady(el, cb, (retries || 0) + 1); }, 50);
        } else {
            console.warn('[_unixUtils] lyte-alert did not upgrade after 1.5 s');
        }
    }

    /**
     * Apply a plain Markdown-to-HTML conversion for demo purposes.
     * Handles **bold**, _italic_, `code` only.
     */
    function markdownToHtml(text) {
        if (!text) return '';
        return text
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/_(.+?)_/g, '<em>$1</em>')
            .replace(/`(.+?)`/g, '<code>$1</code>');
    }

    /**
     * showCustomAlert(args)
     *
     * args {
     *   type            : 'success' | 'error' | 'warning' | 'info' | 'confirm'
     *   heading         : string
     *   primaryMessage  : string
     *   secondaryMessage: string  (optional)
     *   confirmBtnName  : string  (accept button label; default 'OK')
     *   cancelBtnName   : string  (reject button label; default 'Cancel')
     *   customButtons   : array   ([{ type, text }, ...]) — overrides default buttons
     *   isMarkdown      : boolean — convert primaryMessage from Markdown to HTML
     *   onAcceptCallBack: function — called when accept button is clicked (console stub)
     *   onRejectCallback: function — called when reject button is clicked (console stub)
     * }
     */
    function showCustomAlert(args) {
        args = args || {};
        var el = getAlertEl();

        whenReady(el, function (alertEl) {
            /* ── Reset state ─────────────────────────────────────────── */
            try { alertEl.ltProp('show', false); } catch (e) { /* ignore */ }

            /* ── Type ────────────────────────────────────────────────── */
            alertEl.ltProp('type', args.type || 'info');

            /* ── Heading ─────────────────────────────────────────────── */
            alertEl.ltProp('heading', args.heading || '');

            /* ── Messages ────────────────────────────────────────────── */
            var primary = args.primaryMessage || '';
            if (args.isMarkdown) {
                primary = markdownToHtml(primary);
            }
            alertEl.ltProp('primaryMessage', primary);
            alertEl.ltProp('secondaryMessage', args.secondaryMessage || '');

            /* ── Buttons ─────────────────────────────────────────────── */
            var buttons;
            if (args.customButtons && Array.isArray(args.customButtons) && args.customButtons.length) {
                buttons = args.customButtons;
            } else if (args.type === 'confirm') {
                buttons = [
                    { type: 'accept', text: args.confirmBtnName || 'OK' },
                    { type: 'reject', text: args.cancelBtnName  || 'Cancel' }
                ];
            } else {
                buttons = [{ type: 'accept', text: args.confirmBtnName || 'OK' }];
            }
            alertEl.ltProp('buttons', buttons);

            /* ── Show ────────────────────────────────────────────────── */
            setTimeout(function () {
                alertEl.ltProp('show', true);
            }, 30);
        });
    }

    /**
     * showCustomMessage(message, type, duration)
     *
     * Drives a persistent <lyte-messagebox> host element to show a
     * toast-style notification that auto-dismisses after `duration` ms.
     */
    function showCustomMessage(message, type, duration) {
        var el = document.getElementById('gallery-message-host');
        if (!el) {
            el = document.createElement('lyte-messagebox');
            el.id = 'gallery-message-host';
            document.body.appendChild(el);
        }

        whenReady(el, function (msgEl) {
            try { msgEl.ltProp('show', false); } catch (e) { /* ignore */ }

            msgEl.ltProp('type', type || 'success');
            msgEl.ltProp('message', message || '');
            msgEl.ltProp('duration', String(duration || 2000));

            setTimeout(function () {
                msgEl.ltProp('show', true);
            }, 50);
        });
    }

    /* ── Export ──────────────────────────────────────────────────────── */
    global._unixUtils = {
        showCustomAlert: showCustomAlert,
        showCustomMessage: showCustomMessage
    };

}(window));
