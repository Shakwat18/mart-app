const express = require('express')
const { registerController, loginController, verifyEmailController } = require('../controllers/auth.controller')

const authRoute = express.Router()

authRoute.post('/register', registerController)
authRoute.post('/login', loginController)
 authRoute.post('/verifyEmail', verifyEmailController)


module.exports = authRoute