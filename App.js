const express=require("express")

const cors=require('cors')
const app = express()
require ("dotenv").config()
require("./Database/Connection")


const PORT=process.env.PORT||8080

app.use(cors())
app.use(express.json())
app.use('/api',require('./Routing/Route'))
app.get('/divya',(req,res)=>{
    res.send("HELOOO DIVYA")
})
app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})