require('dotenv').config()
const app = require("./app");
const connectDb = require("./config/db");

const port = process.env.PORT


app.listen(port,()=>{
    console.log(`✅ server is running
localhost:${port}`)
connectDb()
})