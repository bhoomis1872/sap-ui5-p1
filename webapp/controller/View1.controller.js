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
    "project1/model/formatter",
    "sap/ui/core/UIComponent"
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
    formatter,
    UIComponent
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

        // 🔹 Navigation from View1 → View2
        onNavigate: function () {

            MessageToast.show("Navigating to View2");

            var oRouter = UIComponent.getRouterFor(this);

            oRouter.navTo("RouteView2", {
                data: "welcome"
            });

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

        // Message Toast
        handleMessageToastPress: function () {

            MessageToast.show("This is a Message Toast");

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