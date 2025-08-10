
const mongoose=require('mongoose')


const RegSchema=new mongoose.Schema({
    name: {
        type:String,
        required:true,
    },
    collegeName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique: true, 
        trim: true
    },
    year:{
        type:String,
        required:true,
    },
    dept:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true
    },
    profile:{
        type:String,
        required:true
    }
})

module.exports=mongoose.model('StudentRegisterModel',RegSchema)