const { registerService, loginService } = require("../services/auth.service");


exports.registerController =async (req, res) => {
 const result=await registerService(req,res)

 
};


exports.loginController =async (req, res) => {
 const result=await loginService(req,res)

};