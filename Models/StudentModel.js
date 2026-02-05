const mongoose = require("mongoose")
const Schema=mongoose.Schema
const StudentSchema=new Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    course:{
        type:String,
        required:true
    },
    college:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    }
})
const ModelStudent=mongoose.model("student",StudentSchema)
module.exports=ModelStudent