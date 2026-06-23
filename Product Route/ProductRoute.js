const express = require("express");
const router = express.Router();

const {createnewproduct, getAllProduct, deleteProduct, getProductById, updateProduct,  } = 
require('../Product Controller/ProductController.js');

router.post("/" , createnewproduct);
router.get("/getallproduct" , getAllProduct ); 
router.get("/:id" , getProductById ); 
router.delete("/delete-product/:id", deleteProduct);
router.put("/update-user/:id", updateProduct);
module.exports = router;