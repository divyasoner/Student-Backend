const Model2=require("../Models/StudentModel")
const addStudent=async(req,res)=>{
    try{
        const{name,age,city,course,college,email}=req.body 
        const newStudent=new Model2({
            name,age,city,course,college,email
        })
        await newStudent.save()
        res.status(201).json({
            message:"Student successfully added",
            data:newStudent
        })
    }catch(error){
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

const getStudent=async(req,res)=>{
    try{
        const data=await Model2.find()
        res.status(200).json({
            message:"Student data fetched successfully",
            data
        })
    }catch(error){
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }
}

const updateStudent=async(req,res)=>{
    try{
        const update=await Model2.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if(!update){
            return res.status(404).json({
                message:"Student not found"
            })
        }
        res.status(200).json({
            message:"Student updated successfully",
            data:update
        })
    }catch(error){
        res.status(500).json({
            message:"Internal server error",
            error:error.message
        })
    }
}

const deleteStudent=async(req,res)=>{
    try{
        const deleted = await Model2.findByIdAndDelete(req.params.id)
        if(!deleted){
            return res.status(404).json({message:"Student not found"})
        }
        res.status(200).json({
            message:"Student deleted successfully"
        })
    }catch(error){
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }
}
module.exports={addStudent,getStudent,updateStudent,deleteStudent}


