const express=require("express");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const {validationResult}=require("express-validator");

const User=require("../models/User");
const {signupValidator,loginValidator}=require("../validators/authValidators");
const {generateAccessToken,generateRefreshToken}=require("../utils/jwt");

const router=express.Router();

//signup
router.post("/signup",signupValidator,async(req,res)=>{

    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()})
    }

    const {name,email,password}=req.body;

    const exists=await User.findOne({email});
    if(exists){
        return res.status(409).json({error:"Email already registered"});
    }

    const hashed=await bcrypt.hash(password,10);

    await User.create({name,email,password:hashed});

    res.status(201).json({message:"User created successfully"})
})


//Login
router.post("/login",loginValidator,async(req,res)=>{

    const errors=validationResult(req);
    if(!errors.isEmpty){
        return res.status(400).json({errors:errors.array()});
    }

    const{email,password}=req.body;

    const user=await User.findOne({email});
    if(!user){
        return res.status(401).json({error:"Invalid credentials"})
    }

    const match=await bcrypt.compare(password,user.password);
    if(!match){
        return res.status(401).json({error:"Invalid credentials"})
    }

    const payload={ id:user._id,email:user.email};

    const accessToken=generateAccessToken(payload);
    const refreshToken=generateRefreshToken(payload);

    user.refreshTokens.push({token:refreshToken,createdAt:new Date()})
    await user.save();

    res.json({
        message:"Login successful",
        accessToken,
        refreshToken
    })
})

//refresh
router.post("/refresh",async (req,res)=>{
    const {refreshToken}=req.body;

    if(!refreshToken){
        return res.status(400).json({error:"Refresh token required"});
    }

    try{
        const decoded=jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET);
        // console.log(decoded);
        
        const user=await User.findById(decoded.id);
        // console.log(user);

        if(!user) {
            return res.status(403).json({error:"User not found"})
        }
        
        const exists=user.refreshTokens.some((rt) => {
            return rt.token === refreshToken
        });
        if(!exists){
            res.status(403).json({error:"Refresh token Revoked"})
        }

        const newAccessToken=generateAccessToken({id:user._id,email:user.email});

        res.json({accessToken:newAccessToken})

    }catch(err){
        res.status(403).json({error:"Invalid refresh token"});
    }
})

//logout
router.post("/logout",async(req,res)=>{
    const {refreshToken}=req.body;

    if(!refreshToken){
        return res.status(400).json({error:"refreshToken required"})
    }

    try{
        const decoded=jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET);
        // console.log(decoded);
        await User.findByIdAndUpdate(decoded.id,
            {$pull:{refreshTokens:{token:refreshToken}}},
            {new:true}
        );

        res.json({message:"Logged out successfully"})
    }catch{
        res.status(400).json({error:"Invalid token"});
    }
})

module.exports=router;