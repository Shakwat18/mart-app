const mongoose= require('mongoose')
require('dotenv').config()

const connectDb= ()=>{
   try {
     mongoose.connect(process.env.MOGO_URL)
    console.log('✅ db is connected');
   } catch (error) {
    console.log('✅ db is not connected: ' + error.message);
   }
}

module.exports = connectDb