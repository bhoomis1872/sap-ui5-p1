sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/UIComponent"
], function (Controller, JSONModel, MessageToast, MessageBox, UIComponent) {
    "use strict";

    return Controller.extend("project1.controller.View2", {

        onInit: function () {

            // Load Subaccount JSON data
            var oModel = new JSONModel(sap.ui.require.toUrl("project1/model/SubaccountDetails.json"));

            oModel.attachRequestCompleted(function () {
                this.getView().setModel(oModel);
            }.bind(this));

            // Employee JSON Model
            var oEmployeeModel = new JSONModel([
                {
                    Name: "Jacob",
                    Tel: "+121212121212",
                    Email: "Jacob@hotmail.com",
                    Address: {
                        street: "591 Memorial Dr",
                        city: "Chicopee",
                        country: "US"
                    }
                },
                {
                    Name: "Emma",
                    Tel: "+131313131313",
                    Email: "Emma@gmail.com",
                    Address: {
                        street: "123 Main St",
                        city: "Springfield",
                        country: "US"
                    }
                }
            ]);

            this.getView().setModel(oEmployeeModel, "Items");

            // ComboBox Model
            var oComboModel = new JSONModel({
                Countries: [
                    { key: "DE", text: "Germany" },
                    { key: "US", text: "United States" },
                    { key: "IN", text: "India" }
                ]
            });

            this.getView().setModel(oComboModel, "countries");

        },

        onPressSuccess: function () {
            MessageBox.success("Action Successful!");
        },

        onPressReject: function () {
            MessageBox.error("Action Rejected!");
        },

        handleMessageToastPress: function () {
            MessageToast.show("This is a sample message toast.");
        },

        onConfirmationMessageBoxPress: function () {
            MessageBox.confirm("Approve purchase order 12345?");
        },

        onAlertMessageBoxPress: function () {
            MessageBox.alert("The quantity exceeds planned quantity.");
        },

        handleLinkPress: function () {
            MessageBox.information("Link clicked!");
        },

        onSave: function () {

            var oView = this.getView();
            var oUsername = oView.byId("input-a");
            var oPassword = oView.byId("input-b");

            if (!oUsername.getValue()) {
                oUsername.setValueState("Error");
                oUsername.setValueStateText("Username required");
                return;
            } else {
                oUsername.setValueState("None");
            }

            if (!oPassword.getValue()) {
                oPassword.setValueState("Error");
                oPassword.setValueStateText("Password required");
                return;
            } else {
                oPassword.setValueState("None");
            }

            MessageBox.success("Data saved successfully!");
        },

        // Navigation to View3
        onNavToView3: function () {

            var oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("RouteView3");

        },

        // Back to View1
        onNavPress: function () {

            var oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("RouteView1");

        },

        // Open Fragment Dialog
        onPressDialog: function () {

            if (!this.pDialog) {
                this.pDialog = this.loadFragment({
                    name: "project1.view.fragment.EmployeeAddDetails"
                });
            }

            this.pDialog.then(function (oDialog) {
                oDialog.open();
            });

        },

        submitDialog: function () {
            alert("I am Add Dialog");
        },

        cancelDialog: function () {
            alert("It is incorrect");
        }

    });

});