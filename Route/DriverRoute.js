const express = require("express");
const router = express.Router();

const { registerdriver } = require('../Controller/DriverController.js');

router.post("/register" , registerdriver);
// router.post("/login" , login ); 
// router.get("/getall" , getAllUsers ); 
// router.get("/:id" , getUserById ); 
// router.delete("/delete-user/:id", deleteUser);
// router.put("/update-user/:id", updateUser);
module.exports = router;