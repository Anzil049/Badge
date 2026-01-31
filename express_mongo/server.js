require("dotenv").config();
const express=require("express");
const mongoose=require("mongoose");

const app=express();

//middleware to parse .json
app.use(express.json());


//mongoose connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(()=>{console.log("database connected")})
    .catch((err)=>{console.log(err)});


//sample route
app.get("/",(req,res)=>{
    res.send("Database connected successfully")
})


//start server
const port=process.env.PORT||3000;
app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
});