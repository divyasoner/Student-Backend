const router=require("express").Router()
const { signup, login } = require("../Contoller/UserController")
const { addStudent ,getStudent,updateStudent,deleteStudent} = require("../Contoller/StudentController")

router.post('/signup',signup)
router.post('/login',login)

router.post("/add",addStudent)
router.get("/get",getStudent)
router.put("/put/:id",updateStudent)
router.delete("/delete/:id",deleteStudent)
module.exports=router

