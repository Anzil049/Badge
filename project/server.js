require("dotenv").config();
const express=require("express");

const connectDB=require("./config/db");
const authRoutes=require("./routes/auth");
const auth=require("./middleware/auth");
const errorHandler=require("./middleware/errorHandler")

const app=express();
app.use(express.json());

connectDB(process.env.MONGO_URI);

//Routes
app.use("/auth",authRoutes);

//Protected route
app.get("/protected",auth,(req,res)=>{
    res.json({message:"Protected route accessed",user:req.user});
})

app.use(errorHandler);

app.listen(process.env.PORT,()=>{
    console.log(`server running on port ${process.env.PORT}`)
})