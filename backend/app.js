const express = require('express')
const morgan= require('morgan')
const cors= require('cors')
const cookieParser = require('cookie-parser')
const authRoute = require('./routes/auth.route')

const app = express()

app.use(morgan('dev'))
app.use(cors())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.use('/api/auth', authRoute)



module.exports = app