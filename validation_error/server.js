require("dotenv").config();
const express=require("express");
const {generateToken}=require("./jwt.js");
const auth=require("./authMiddleware.js");

const validateLogin=require("./middlewares/validate.js");
const errorHandler=require("./middlewares/errorHandler.js");

const app=express();
app.use(express.json());

//login route -> issue JwT(with validation)
app.post("/login",validateLogin,(req,res,next)=>{

    try{
        const{username}=req.body;
        //normally validate username,password here
        const token=generateToken({username});

        res.json({token});
    }catch(err){
        next(err)  //pass error to global handler
    }
});


//protected route   
app.get("/protected",auth,(req,res,next)=>{
    try{
        res.json({
            message:"Access Granted",
            user:req.user
        });
    }catch(err){
        next(err)
    }
});

//global error handle
app.use(errorHandler);

app.listen(3000,()=>{
    console.log("server running on port http://localhost:3000")
})


