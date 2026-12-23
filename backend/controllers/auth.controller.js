const {
  registerService,
  loginService,
  verifyEmailService,
  forgotPasswordService,
} = require("../services/auth.service");


exports.registerController =async (req, res) => {
 await registerService(req, res);
};


exports.loginController =async (req, res) => {
 await loginService(req, res);
};

exports.verifyEmailController =async (req, res) => {
 await verifyEmailService(req, res);
};
exports.forgotPasswordController =async (req, res) => {
 await forgotPasswordService(req, res);
};