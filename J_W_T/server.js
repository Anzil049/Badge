require("dotenv").config();
const express=require("express");
const {generateToken}=require("./jwt.js");
const auth=require("./authMiddleware.js");

const app=express();
app.use(express.json());

//login route -> issue JwT
app.post("/login",(req,res)=>{
    const{username}=req.body;
    //normally validate username,password here
    const token=generateToken({username});

    res.json({token});
});

app.get("/protected",auth,(req,res)=>{
    res.json({
        message:"Access Granted",
        user:req.user
    });
});

app.listen(3000,()=>{
    console.log("server running on port http://localhost:3000")
})


