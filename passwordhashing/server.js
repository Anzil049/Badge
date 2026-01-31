const bcrypt=require("bcryptjs");

async function hashPassword(password) {
    let salt=await bcrypt.genSalt(15);
    let hashed=await bcrypt.hash(password,salt);
    return hashed;
}


//example usage
(async ()=>{
    let password="sahal1234";
    let hashedpassword=await hashPassword(password);
    console.log(`hashed password:${hashedpassword}`)
    
    //verify
    const isMatch=await bcrypt.compare("sahal124",hashedpassword);
    console.log(`Match:${isMatch}`);
})();


