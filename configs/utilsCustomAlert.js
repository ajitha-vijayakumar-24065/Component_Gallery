/**
 * utilsCustomAlert.js — Gallery config for _unixUtils.showCustomAlert
 *
 * Follows the { meta, methods, routes } gallery config schema.
 * Each method carries:
 *   - propSchema  : maps arg key → input type (string|boolean|enum|code|json)
 *   - defaultArgs : initial values shown in the editor and props panel
 */

var utilsCustomAlert = {

    meta: {
        componentName: "utilsCustomAlert",
        title: "Custom Alert",
        description: "Utility-driven alert/confirm dialogs powered by _unixUtils.showCustomAlert().",
        note: "Clicking the button calls the live utility function. Callbacks log to the browser console.",
        version: "1.0"
    },

    methods: [

        /* ── 1. Basic Success Alert ─────────────────────────────────── */
        {
            name: "basicSuccessAlert",
            signature: "Basic Success Alert",
            description: "Displays a success alert with a simple confirmation message.",
            sampleCode: "_unixUtils.showCustomAlert({\n  type: 'success',\n  heading: 'Success',\n  primaryMessage: 'Your changes have been saved successfully.'\n});",
            showButton: true,
            buttons: [{ name: "Basic Success Alert" }],
            defaultArgs: {
                type: "success",
                heading: "Success",
                primaryMessage: "Your changes have been saved successfully."
            },
            propSchema: {
                type:           { type: "enum", options: ["success", "error", "warning", "info", "confirm"], disabled: true },
                heading:        { type: "string" },
                primaryMessage: { type: "string" }
            }
        },

        /* ── 2. Error Alert ─────────────────────────────────────────── */
        {
            name: "errorAlert",
            signature: "Error Alert",
            description: "Displays an error alert with primary and secondary messages.",
            sampleCode: "_unixUtils.showCustomAlert({\n  type: 'error',\n  heading: 'Error',\n  primaryMessage: 'An error occurred while processing your request.',\n  secondaryMessage: 'Please try again later.'\n});",
            showButton: true,
            buttons: [{ name: "Error Alert" }],
            defaultArgs: {
                type: "error",
                heading: "Error",
                primaryMessage: "An error occurred while processing your request.",
                secondaryMessage: "Please try again later."
            },
            propSchema: {
                type:             { type: "enum", options: ["success", "error", "warning", "info", "confirm"], disabled: true },
                heading:          { type: "string" },
                primaryMessage:   { type: "string" },
                secondaryMessage: { type: "string" }
            }
        },

        /* ── 3. Warning Alert ───────────────────────────────────────── */
        {
            name: "warningAlert",
            signature: "Warning Alert",
            description: "Displays a warning with a caution message before a user proceeds.",
            sampleCode: "_unixUtils.showCustomAlert({\n  type: 'warning',\n  heading: 'Warning',\n  primaryMessage: 'This action may have unintended consequences.',\n  secondaryMessage: 'Are you sure you want to continue?'\n});",
            showButton: true,
            buttons: [{ name: "Warning Alert" }],
            defaultArgs: {
                type: "warning",
                heading: "Warning",
                primaryMessage: "This action may have unintended consequences.",
                secondaryMessage: "Are you sure you want to continue?"
            },
            propSchema: {
                type:             { type: "enum", options: ["success", "error", "warning", "info", "confirm"], disabled: true },
                heading:          { type: "string" },
                primaryMessage:   { type: "string" },
                secondaryMessage: { type: "string" }
            }
        },

        /* ── 4. Info Alert ──────────────────────────────────────────── */
        {
            name: "infoAlert",
            signature: "Info Alert",
            description: "Displays an informational message to the user.",
            sampleCode: "_unixUtils.showCustomAlert({\n  type: 'info',\n  heading: 'Information',\n  primaryMessage: 'Your session will expire in 5 minutes.'\n});",
            showButton: true,
            buttons: [{ name: "Info Alert" }],
            defaultArgs: {
                type: "info",
                heading: "Information",
                primaryMessage: "Your session will expire in 5 minutes."
            },
            propSchema: {
                type:           { type: "enum", options: ["success", "error", "warning", "info", "confirm"], disabled: true },
                heading:        { type: "string" },
                primaryMessage: { type: "string" }
            }
        },

        /* ── 5. Confirm Dialog ──────────────────────────────────────── */
        {
            name: "confirmDialog",
            signature: "Confirm Dialog",
            description: "Prompts the user to confirm or cancel a destructive action. Callbacks fire on button click.",
            sampleCode: "_unixUtils.showCustomAlert({\n  type: 'confirm',\n  heading: 'Confirm Action',\n  primaryMessage: 'Are you sure you want to delete this item?',\n  confirmBtnName: 'Delete',\n  cancelBtnName: 'Cancel',\n  onAcceptCallBack: function() { console.log('Confirmed'); },\n  onRejectCallback: function() { console.log('Rejected'); }\n});",
            showButton: true,
            buttons: [{ name: "Confirm Dialog" }],
            defaultArgs: {
                type: "confirm",
                heading: "Confirm Action",
                primaryMessage: "Are you sure you want to delete this item?",
                confirmBtnName: "Delete",
                cancelBtnName: "Cancel"
            },
            propSchema: {
                type:             { type: "enum", options: ["confirm"], disabled: true },
                heading:          { type: "string" },
                primaryMessage:   { type: "string" },
                confirmBtnName:   { type: "string" },
                cancelBtnName:    { type: "string" },
                onAcceptCallBack: { type: "code" },
                onRejectCallback: { type: "code" }
            }
        },

        /* ── 6. HTML Content Alert ──────────────────────────────────── */
        {
            name: "htmlContentAlert",
            signature: "HTML Content Alert",
            description: "Renders HTML markup inside the alert's primary message area.",
            sampleCode: "_unixUtils.showCustomAlert({\n  type: 'info',\n  heading: 'Rich Content',\n  primaryMessage: '<b>Bold</b> and <i>italic</i> with <u>underline</u>.',\n  isHtml: true\n});",
            showButton: true,
            buttons: [{ name: "HTML Content Alert" }],
            defaultArgs: {
                type: "info",
                heading: "Rich Content",
                primaryMessage: "<b>Bold</b> and <i>italic</i> with <u>underline</u>.",
                isHtml: true
            },
            propSchema: {
                type:           { type: "enum", options: ["success", "error", "warning", "info", "confirm"], disabled: true },
                heading:        { type: "string" },
                primaryMessage: { type: "string" },
                isHtml:         { type: "boolean" }
            }
        },

        /* ── 7. Markdown Alert ──────────────────────────────────────── */
        {
            name: "markdownAlert",
            signature: "Markdown Alert",
            description: "Renders Markdown-formatted text in the alert's message area.",
            sampleCode: "_unixUtils.showCustomAlert({\n  type: 'info',\n  heading: 'Markdown Content',\n  primaryMessage: '**Bold**, _italic_, and `inline code`.',\n  isMarkdown: true\n});",
            showButton: true,
            buttons: [{ name: "Markdown Alert" }],
            defaultArgs: {
                type: "info",
                heading: "Markdown Content",
                primaryMessage: "**Bold**, _italic_, and `inline code`.",
                isMarkdown: true
            },
            propSchema: {
                type:           { type: "enum", options: ["success", "error", "warning", "info", "confirm"], disabled: true },
                heading:        { type: "string" },
                primaryMessage: { type: "string" },
                isMarkdown:     { type: "boolean" }
            }
        },

        /* ── 8. Custom Buttons Alert ────────────────────────────────── */
        {
            name: "customButtonsAlert",
            signature: "Custom Buttons Alert",
            description: "Alert with a fully customized button array — labels and types are freely configurable.",
            sampleCode: "_unixUtils.showCustomAlert({\n  type: 'confirm',\n  heading: 'Choose an Option',\n  primaryMessage: 'Please select one of the following actions:',\n  customButtons: [\n    { type: 'accept', text: 'Save & Continue' },\n    { type: 'reject', text: 'Discard Changes' }\n  ]\n});",
            showButton: true,
            buttons: [{ name: "Custom Buttons Alert" }],
            defaultArgs: {
                type: "confirm",
                heading: "Choose an Option",
                primaryMessage: "Please select one of the following actions:",
                customButtons: [
                    { type: "accept", text: "Save & Continue" },
                    { type: "reject", text: "Discard Changes" }
                ]
            },
            propSchema: {
                type:           { type: "enum", options: ["success", "error", "warning", "info", "confirm"], disabled: true },
                heading:        { type: "string" },
                primaryMessage: { type: "string" },
                customButtons:  { type: "json" }
            }
        }

    ],

    routes: [
        {
            Name: "customAlert",
            children: [
                { Name: "basicSuccessAlert" },
                { Name: "errorAlert" },
                { Name: "warningAlert" },
                { Name: "infoAlert" },
                { Name: "confirmDialog" },
                { Name: "htmlContentAlert" },
                { Name: "markdownAlert" },
                { Name: "customButtonsAlert" }
            ]
        }
    ]

};
