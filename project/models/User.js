const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
    
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },

    //store refresh tokens for logout/revoke
    refreshTokens:[{
        token:String,
        createdAt:Date
    }]

},{timestamps:true});

module.exports=mongoose.model("User",userSchema);