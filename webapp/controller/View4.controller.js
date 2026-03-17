sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/odata/v2/ODataModel"    
], function (Controller, ODataModel) {
    "use strict";

    return Controller.extend("project1.controller.View4", {
        onInit: function () {
            var oSmartTable = this.byId("smartTable");

            oSmartTable.attachInitialise(function () {
                oSmartTable.rebindTable();
            });
        }
    });
});