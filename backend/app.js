const express = require('express')
const morgan= require('morgan')
const cors= require('cors')
const cookieParser = require('cookie-parser')
const authRoute = require('./routes/auth.route')

const app = express()
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())

app.use(morgan('dev'))
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }
    return callback(new Error(`CORS blocked origin: ${origin}`))
  },
  credentials: true
}))
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.use('/api/auth', authRoute)



module.exports = app