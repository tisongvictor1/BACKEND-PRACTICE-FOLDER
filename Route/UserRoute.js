const express = require("express");
const router = express.Router();

const {register, login, getAllUsers, getUserById, deleteUser, updateUser,  } = require('../controller/UserController.js');

router.post("/register" , register);
router.post("/login" , login ); 
router.get("/getall" , getAllUsers ); 
router.get("/:id" , getUserById ); 
router.delete("/delete-user/:id", deleteUser);
router.put("/update-user/:id", updateUser);
module.exports = router;