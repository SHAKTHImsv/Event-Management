const express=require('express')
const app=express()
const dotenv=require('dotenv')
const path=require('path')
const cors=require("cors")
const db=require('./config/db')
const Register=require('./routers/Regrouter')
const Login  = require('./routers/Login')
dotenv.config({path:path.join(__dirname,'config','config.env')})

app.use(cors())
app.use(express.json())
app.use('/',Register)
app.use('/',Login)
db()

app.listen(process.env.PORT,()=>{
    console.log("Server connected")
})