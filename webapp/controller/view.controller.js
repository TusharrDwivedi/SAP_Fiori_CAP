sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], (Controller,UIComponent) => {
    "use strict";

    return Controller.extend("project1.controller.view", {
        onInit() {
          var oRouter = UIComponent.getRouterFor(this);
          oRouter.getRoute("dashboard").attachPatternMatched(this._onobjectMatched,this)
          // initialize model
          var oUserModel= new sap.ui.model.json.JSONModel();
          this.getOwnerComponent().setModel(oUserModel,"oUserModel");

        },
        
          _onobjectMatched: function(oEvent) {
            const oUserModel = this.getOwnerComponent().getModel("oUserModel");
           const user_name = oEvent.getParameter("arguments").name;
           oUserModel.setProperty("/username", user_name);
           },

        loginButton: function () {
        let username=this.getView().byId("input1").getValue();
        let password=this.getView().byId("input2").getValue();
         var storedUser = localStorage.getItem(username);
        
        
         if (!storedUser) {
         sap.m.MessageToast.show("User not found!");
         return;
          }
          var userData = JSON.parse(storedUser);
          
         if (userData.password === password) {
        sap.m.MessageToast.show("Login successful!");
        // Navigate to next page or dashboard
          } else {
          sap.m.MessageToast.show("Incorrect password!");
          }


          var oRouter = UIComponent.getRouterFor(this);
          oRouter.navTo("dashboard", {
          name:userData.fullName

        }
        
    );
    
      },
      onRegisterLinkPress: function(){
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("user")
      }
    });
});