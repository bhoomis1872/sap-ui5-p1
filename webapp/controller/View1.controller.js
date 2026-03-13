sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Text",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/VBox",
    "sap/ui/core/format/DateFormat",
    "project1/model/formatter"
], function (
    Controller,
    MessageToast,
    MessageBox,
    Dialog,
    Button,
    Text,
    Input,
    Label,
    VBox,
    DateFormat,
    formatter
) {
    "use strict";

    return Controller.extend("project1.controller.View1", {

        formatter: formatter,

        onInit: function () {

            console.log("View1 Loaded");

            var today = new Date();
            var formattedDate = this.formatter.dateFormat(today);

            console.log("Today's Date:", formattedDate);

        },

        // Account button
        onPress: function () {

            MessageToast.show("Account Button Pressed");

        },

        // Navigation button
        onNavigate: function () {

            MessageToast.show("Navigation button clicked");

        },

        // Success button
        onPressSuccess: function () {

            MessageToast.show("Success button pressed");

        },

        // Reject button
        onPressReject: function () {

            MessageToast.show("Reject button pressed");

        },

        // Capture date from DatePicker
        onCaptureDate: function () {

            var oDate = this.byId("datePicker").getDateValue();

            if (!oDate) {
                MessageToast.show("Please select a date");
                return;
            }

            var oDateFormat = DateFormat.getDateInstance({
                pattern: "dd-MM-yyyy"
            });

            var sFormattedDate = oDateFormat.format(oDate);

            console.log("Selected Date:", sFormattedDate);

            this.byId("dateText").setText("Selected Date: " + sFormattedDate);

            MessageToast.show("Captured Date: " + sFormattedDate);

        },

        // Default dialog
        onDefaultDialogPress: function () {

            var oDialog = new Dialog({
                title: "Simple Dialog",
                content: new Text({
                    text: "This is a default dialog example."
                }),

                beginButton: new Button({
                    text: "OK",
                    press: function () {
                        oDialog.close();
                    }
                }),

                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        oDialog.close();
                    }
                }),

                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();

        },

        // Message Toast
        handleMessageToastPress: function () {

            MessageToast.show("This is a Message Toast");

        },

        // Confirmation message box
        onConfirmationMessageBoxPress: function () {

            MessageBox.confirm("Are you sure?", {
                title: "Confirmation",
                onClose: function (oAction) {
                    MessageToast.show("Action: " + oAction);
                }
            });

        },

        // Alert message box
        onAlertMessageBoxPress: function () {

            MessageBox.alert("This is an alert message!", {
                title: "Alert"
            });

        },

        // Custom dialog
        onPressDialog: function () {

            var oDialog = new Dialog({
                title: "User Dialog",

                content: new VBox({
                    items: [
                        new Label({ text: "Name" }),
                        new Input(),
                        new Label({ text: "Email" }),
                        new Input()
                    ]
                }),

                beginButton: new Button({
                    text: "Submit",
                    press: function () {
                        MessageToast.show("Submitted");
                        oDialog.close();
                    }
                }),

                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        oDialog.close();
                    }
                }),

                afterClose: function () {
                    oDialog.destroy();
                }

            });

            oDialog.open();

        },

        // Edit employee dialog
        onPressEditDialog: function () {

            var oDialog = new Dialog({
                title: "Edit Employee",

                content: new VBox({
                    items: [

                        new Label({ text: "Employee Name" }),
                        new Input(),

                        new Label({ text: "Email" }),
                        new Input(),

                        new Label({ text: "Phone" }),
                        new Input()

                    ]
                }),

                beginButton: new Button({
                    text: "Update",
                    press: function () {
                        MessageToast.show("Employee Updated");
                        oDialog.close();
                    }
                }),

                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        oDialog.close();
                    }
                }),

                afterClose: function () {
                    oDialog.destroy();
                }

            });

            oDialog.open();

        },

        // Link press
        handleLinkPress: function () {

            MessageBox.information("This is a message box triggered from link.");

        },

        // Employee list selection
        onPersonSelect: function (oEvent) {

            var oItem = oEvent.getParameter("listItem");
            var sName = oItem.getTitle();

            MessageToast.show("Selected: " + sName);

        },

        // Save button
        onSave: function () {

            var username = this.byId("input-a").getValue();
            var password = this.byId("input-b").getValue();

            var today = new Date();
            var formattedDate = this.formatter.dateFormat(today);

            MessageToast.show("Saved for user: " + username + " on " + formattedDate);

        }

    });

});