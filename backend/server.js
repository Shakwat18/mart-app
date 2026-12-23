const app = require("./app");
const connectDb = require("./config/db");
require('dotenv').config()

const port = process.env.PORT


app.listen(port,()=>{
    console.log(`✅ server is running
localhost:${port}`)
connectDb()
})