const User = require('../model/UserModel.js')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// REGISTER FUNCTION

exports.register = async(req, res) =>{
    try {
const {email,userName,address,phoneNumber,age,gender,country,password} = req.body
const existingUser = await User.findOne({email})
if(existingUser) {
    return 
    res.status(400).json({
        sucess: false,
        message:"Email already Exist"
    })
}
const hashedPassword = await bcrypt.hash(password, 10)

const user = await User.create({
    email,
    userName,
    address,
    phoneNumber,
    age,
    gender,
    country,
    password: hashedPassword,
})
res.status(200).json({
    sucess: true,
    message: "Registration Successful"
})
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


//LOGIN FUNCTION

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    let user = await User.findOne({ email });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }
    let token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT,
      {
        expiresIn: "1hr",
      },
    );
    res.status(200).json({
      sucess: true,
      message: "Login Successful",
      token,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//GET ALL USER FUNCTION

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({
      sucess: true,
      message: "users retrieved Successful",
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//GET SINGLE USER FUNCTION

exports.getUserById = async (req, res) => {
  try {
    let user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "retrived sucessfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


//  DELETE USER
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

//UPDATE USER FUNCTION 


// UPDATE USER
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      email,
      userName,
      address,
      phoneNumber,
      age,
      gender,
      country,
      password,
    } = req.body;

    // Find user first
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Hash password if provided
    let hashedPassword = user.password;

    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      {
        email,
        userName,
        address,
        phoneNumber,
        age,
        gender,
        country,
        password: hashedPassword,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};