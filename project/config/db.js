const mongoose=require("mongoose");

async function connectDB(uri){
    try{
        await mongoose.connect(uri);
        console.log("mongoDB connected");
    }catch(err){
        console.log("mongodb connection error",err);
        process.exit(1);
    }  
}

module.exports=connectDB;