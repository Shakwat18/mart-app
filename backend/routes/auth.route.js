const express = require('express')
const { registerController, loginController, verifyEmailController, forgotPasswordController, resetPasswordController, verifyOTPController, sessionController, logOutController } = require('../controllers/auth.controller')
const { authMiddleware } = require('../middleware/auth.middleware')

const authRoute = express.Router()

authRoute.post('/register', registerController)
authRoute.post('/login', loginController)
 authRoute.get('/verifyEmail', verifyEmailController)
 authRoute.post('/verifyOTP', verifyOTPController)
 authRoute.post('/forgetPassword', forgotPasswordController)
 authRoute.patch('/resetPassword', resetPasswordController)
 authRoute.get('/session', authMiddleware,sessionController)
 authRoute.get('/logOut', logOutController)


module.exports = authRoute