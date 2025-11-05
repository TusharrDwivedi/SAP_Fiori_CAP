sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("project1.controller.user", {
    onInit() {
        
 var oModel = new sap.ui.model.json.JSONModel({
        fullName: "",
        username: "",
        password: "",
        confirmPassword: ""
    });
    this.getView().setModel(oModel, "signupModel");
},
   registerButton: function () {
    var fullName = this.byId("input11").getValue();
    var username = this.byId("input12").getValue();
    var password = this.byId("input21").getValue();
    var confirmPassword = this.byId("input22").getValue();

    if (password !== confirmPassword) {
        sap.m.MessageToast.show("Passwords do not match!");
        return;
    }

    var userData = {
        fullName: fullName,
        username: username,
        password: password
    };

    
    localStorage.setItem(username, JSON.stringify(userData));
    sap.m.MessageToast.show("User registered successfully!");
    
       var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
  oRouter.navTo("login");
}



  });
});