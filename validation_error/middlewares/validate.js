function validateLogin(req,res,next){

    const{username}=req.body;

    if(!username||username.trim()===""){
        return next({status:400,message:"username is required"});
    }

    next();

}

module.exports=validateLogin;