require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./config/db");

app.use(express.json());

connectDB();


app.use("/auth", require("./routes/authRoutes"));
app.use("/", require("./routes/protectedRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));
