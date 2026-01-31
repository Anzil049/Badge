require("dotenv").config();
const express=require("express");
const jwt=require("jsonwebtoken");

const {generateAccessToken,generateRefreshToken}=require("./jwt");
const auth=require("./authMiddleware.js");
const {addToken,removeToken,exists}=require("./refreshStore.js");

const app=express();
app.use(express.json());


//login route->generate access and refresh token; 
app.post("/login",(req,res)=>{

    const {username}=req.body;
    if(!username){
        return res.status(400).json({error:"username required"});
    }

    const payload={username};
    const accessToken=generateAccessToken(payload);
    const refreshToken=generateRefreshToken(payload);

    addToken(refreshToken);
    res.json({accessToken,refreshToken});

})


//protected route
app.get("/protected",auth,(req,res)=>{
    res.json({
        message:"You Accesed a protected route",
        user:req.user
    })
})


//refresh route->issue new access token
app.post("/refresh",(req,res)=>{
    const {refreshToken}=req.body;

    if(!refreshToken){
        return res.status(401).json({error:"refresh token required"})
    }
    if(!exists(refreshToken)){
        return res.status(403).json({error:"invalid refresh token"})
    }

    jwt.verify(refreshToken,process.env.REFRESH_SECRET,(err,user)=>{
        if(err){
            return res.status(403).json({error:"invalid refresh token"})
        }

        const accessToken=generateAccessToken({username:user.username});

        res.json({accessToken});
    })
})


//logout->Delete refresh token
app.post("/logout",(req,res)=>{
    const {refreshToken}=req.body;

    if(!refreshToken){
        return res.status(400).json({error:"Refresh Token required"});
    }

    removeToken(refreshToken);

    res.json({message:"Logged out successfully"});
})


app.listen(3000,()=>{
    console.log("server running at http://localhost:3000");
})




