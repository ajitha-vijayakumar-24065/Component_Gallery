/**
 * utilsCustomMessage.js — Gallery config for _unixUtils.showCustomMessage
 *
 * Follows the { meta, methods, routes } gallery config schema.
 * showCustomMessage takes positional args: (message, type, duration)
 */

var utilsCustomMessage = {

    meta: {
        componentName: "utilsCustomMessage",
        title: "Custom Message",
        description: "Custom Message utility is used to display system notifications to the user. These messages can indicate success, failure, warnings, or informational updates in a simple and non-intrusive way.",
        note: "Clicking the button calls the live utility function. Messages appear as a toast notification at the top of the page.",
        version: "1.0"
    },

    argsStyle: "positional",
    argsOrder: ["message", "type", "duration"],

    methods: [

        /* ── 1. Success Message ─────────────────────────────────────── */
        {
            name: "successMessage",
            signature: "Success Message",
            description: "Displays a success message for a specific duration.",
            sampleCode: '_unixUtils.showCustomMessage("Action saved successfully", "success", 3000);',
            showButton: true,
            buttons: [{ name: "Success Message" }],
            defaultArgs: {
                message: "Action saved successfully",
                type: "success",
                duration: 3000
            },
            propSchema: {
                message:  { type: "string" },
                type:     { type: "enum", options: ["success", "error", "warning", "info"], disabled: true },
                duration: { type: "string" }
            }
        },

        /* ── 2. Error Message ───────────────────────────────────────── */
        {
            name: "errorMessage",
            signature: "Error Message",
            description: "Displays an error/failure message for a specific duration.",
            sampleCode: '_unixUtils.showCustomMessage("Action failed to save", "error", 3000);',
            showButton: true,
            buttons: [{ name: "Error Message" }],
            defaultArgs: {
                message: "Action failed to save",
                type: "error",
                duration: 3000
            },
            propSchema: {
                message:  { type: "string" },
                type:     { type: "enum", options: ["success", "error", "warning", "info"], disabled: true },
                duration: { type: "string" }
            }
        },

        /* ── 3. Warning Message ─────────────────────────────────────── */
        {
            name: "warningMessage",
            signature: "Warning Message",
            description: "Displays a warning message for a specific duration.",
            sampleCode: '_unixUtils.showCustomMessage("Action might have unexpected results", "warning", 3000);',
            showButton: true,
            buttons: [{ name: "Warning Message" }],
            defaultArgs: {
                message: "Action might have unexpected results",
                type: "warning",
                duration: 3000
            },
            propSchema: {
                message:  { type: "string" },
                type:     { type: "enum", options: ["success", "error", "warning", "info"], disabled: true },
                duration: { type: "string" }
            }
        },

        /* ── 4. Info Message ────────────────────────────────────────── */
        {
            name: "infoMessage",
            signature: "Information Message",
            description: "Displays an informational message for a specific duration.",
            sampleCode: '_unixUtils.showCustomMessage("For your information, the process is running", "info", 3000);',
            showButton: true,
            buttons: [{ name: "Information Message" }],
            defaultArgs: {
                message: "For your information, the process is running",
                type: "info",
                duration: 3000
            },
            propSchema: {
                message:  { type: "string" },
                type:     { type: "enum", options: ["success", "error", "warning", "info"], disabled: true },
                duration: { type: "string" }
            }
        }
    ],

    routes: [
        {
            Name: "customMessage",
            children: [
                { Name: "successMessage" },
                { Name: "errorMessage" },
                { Name: "warningMessage" },
                { Name: "infoMessage" }
            ]
        }
    ]
};
