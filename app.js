
//This line of code connects you automatically to your database(It's a new update)
const dns = require ("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

//importing all your dependencies
require('dotenv').config();
const express = require("express")
const mongoose = require('mongoose');
const app = express();
const cors = require("cors");

//Importing your route to app.js
const userRoute = require("./Route/UserRoute.js")
const productRoute = require("./Product Route/ProductRoute.js")
const driverRoute = require("./Route/DriverRoute.js")


const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.get("/", (req, res) => {
    res.send("Hello Emma! Your root route is working fine. ");
});

app.use("/api/auth", userRoute);
app.use("/api/product", productRoute);
app.use("/api/drivers", driverRoute);

mongoose.connect(process.env.MONGO_URI,)
.then(()=> console.log("✅Successfully connected to MongoDB!"))
.catch((error)=> console.log("❌MongoDB connection error:", error));
app.listen(PORT, () =>{
    console.log("Server is running fine");
});
