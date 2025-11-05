sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("project1.controller.dashboard", {
    onInit() {
    },
    onLogout: function () {
      var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
      oRouter.navTo("login"); // Make sure "login" is a valid route name
    },
    
 onFeedback: function () {
  sap.m.MessageToast.show("Opening Feedback Form...");
  var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
  oRouter.navTo("feedback"); 

}

  });
});