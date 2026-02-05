const mongoose = require("mongoose")
const mongo_url=process.env.MONGO_CONN
mongoose.connect(mongo_url).then(()=>{
    console.log("MongoDB Connection Successfull")
}).catch((err)=>{
    console.log("Connection Failed",err)
})