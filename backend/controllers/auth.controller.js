const {
  registerService,
  loginService,
  verifyEmailService,
  forgotPasswordService,
  resetPasswordService,
  verifyOTPService,
  sessionService,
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
exports.verifyOTPController =async (req, res) => {
 await verifyOTPService(req, res);
};
exports.forgotPasswordController =async (req, res) => {
 await forgotPasswordService(req, res);
};
exports.resetPasswordController =async (req, res) => {
 await resetPasswordService(req, res);
};
exports.sessionController =async (req, res) => {
 await sessionService(req, res);
};