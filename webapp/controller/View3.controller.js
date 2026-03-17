sap.ui.define([
"sap/ui/core/mvc/Controller",
"sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
"use strict";

return Controller.extend("project1.controller.View3", {

onInit: function () {

},

onNavToView4: function () {
   var oRouter = UIComponent.getRouterFor(this);
   oRouter.navTo("RouteView4");
}

});
});