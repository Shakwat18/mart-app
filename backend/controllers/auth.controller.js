const { registerService, loginService, verifyEmailService } = require("../services/auth.service");


exports.registerController =async (req, res) => {
 const result=await registerService(req,res)

 
};


exports.loginController =async (req, res) => {
 const result=await loginService(req,res)

};

exports.verifyEmailController =async (req, res) => {
 const result=await verifyEmailService(req,res)

};