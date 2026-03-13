sap.ui.define([], function () {
    "use strict";

    return {

        // Convert text to uppercase
        toUpper: function (sValue) {
            if (!sValue) {
                return "";
            }
            return sValue.toUpperCase();
        },

        // Email formatting
        emailFormat: function (sEmail) {
            if (!sEmail) {
                return "";
            }
            return "Email: " + sEmail;
        },

        // Phone formatting
        phoneFormat: function (sPhone) {
            if (!sPhone) {
                return "";
            }
            return "Tel: " + sPhone;
        },

        // Date formatting
        dateFormat: function (oDate) {

            if (!oDate) {
                return "";
            }

            var oDateFormat = sap.ui.core.format.DateFormat.getDateInstance({
                pattern: "dd-MM-yyyy"
            });

            return oDateFormat.format(new Date(oDate));
        }

    };
});