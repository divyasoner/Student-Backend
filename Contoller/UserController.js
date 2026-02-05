const Model=require("../Models/UserModel")
const bcrypt=require("bcrypt")
const jwt = require("jsonwebtoken")

const signup=async(req,res)=>{
    try{

        const {name,email,password}=req.body
        const user=await Model.findOne({email})
        if(user){
            return res.status(409).json({
                message:"already exist",success:false
            })
            
        }
        const hashpassword=await bcrypt.hash(password,10)
        const newUser=new Model({name,email,password:hashpassword})
        await newUser.save()
        res.status(201).json({
                message: "signup successfully",
                success: true
            })
    }catch(error){
        res.status(500).json({
            message:"internal server error",success:false
        })
    }
}

const login = async(req,res)=>{
    try{
        const{email,password}=req.body
        const user=await Model.findOne({email})
        if(!user){
            return res.status(401).json({
                message:"invalid password or email",success:false
            })
        }
        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(401).json({
             message:"invalid password",
             success:false
            })
        }
        const token = jwt.sign({
            id:user._id
        },
        process.env.JWT_SECRET,
        {expiresIn:"24h"}
    )
    res.status(200).json({
        message:"login successfuly",success:true,
        token,
        user:{
            name:user.name,
            email:user.email
        }
    })
    }catch(error){
        console.log(error)
        res.status(500).json({
            message:"internal server error",
            success:false
        })
    }
}
module.exports={signup,login}