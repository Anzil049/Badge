const jwt=require("jsonwebtoken");

function generateRefreshToken(payload){
    return jwt.sign(payload,process.env.REFRESH_SECRET,{expiresIn:"7d"});
}

function generateAccessToken(payload){
    return jwt.sign(payload,process.env.ACCESS_SECRET,{expiresIn:"15m"});
}

module.exports={generateRefreshToken,generateAccessToken};