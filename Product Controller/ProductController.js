const Product = require('../Product Model/ProductSchema.js');
// Only import User model if you actually need it
// const User = require('../Model/UserSchema.js');

exports.createnewproduct = async (req, res) => {
  try {
    const {
      title,
      quantity,
      price,
      description,
      rating,
      image,
      createdBy,
    } = req.body;

    const existingProduct = await Product.findOne({ title });

    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Title already exists",
      });
    }

    const commodity = await Product.create({
      title,
      quantity,
      price,
      description,
      rating,
      image,
      createdBy,
    });

    res.status(201).json({
      success: true,
      message: "Product Created Successfully",
      commodity,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


//GET ALL PRODUCTS FUNCTION
exports.getAllProduct = async (req, res) => {
  try {
    const product = await Product.find()
      .populate("createdBy", "userName email country gender")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Products retrieved successfully",
      count: product.length,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


//GET PRODUCT BY ID

exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


//DELETE PRODUCT FUNCTION

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE PRODUCT

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};