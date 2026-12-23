const express = require('express')
const { registerController, loginController, verifyEmailController, forgotPasswordController } = require('../controllers/auth.controller')

const authRoute = express.Router()

authRoute.post('/register', registerController)
authRoute.post('/login', loginController)
 authRoute.get('/verifyEmail', verifyEmailController)
 authRoute.post('/resetPassword', forgotPasswordController)


module.exports = authRoute