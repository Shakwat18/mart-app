const nodemailer = require("nodemailer");
require('dotenv').config()
// Create a transporter using SMTP


const createTransporter=()=>{
const transporter = nodemailer.createTransport({
  service:'gmail',
  // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

return {transporter, senderEmail:process.env.SMTP_USER }
}

module.exports= createTransporter