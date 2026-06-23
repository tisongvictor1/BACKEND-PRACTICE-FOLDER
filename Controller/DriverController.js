const Driver = require ("../Model/DriverModel")

const bcrypt = require("bcryptjs");
const jwt = require ("jsonwebtoken")

exports.registerdriver = async (req, res)=>{
try {
    const{ 
  name,
  email,
  phoneNumber,
  licenseNumber,
  vehicleType,
  vehiclePlateNumber,
  isAvailable,
  password,
}=req.body

const existingDriver = await Driver.findOne({email})
if(existingDriver){
return res.status(400).json({
success: false,
message: "Email exists"
    })
}
const hashedPassword = await bcrypt.hash(password, 10)

const driver = await Driver.create({
  name,
  email,
  phoneNumber,
  licenseNumber,
  vehicleType,
  vehiclePlateNumber,
  isAvailable,
  password:hashedPassword
})
res.status(200).json({
    success: true,
    message: "You have been verified"
})
} catch (error) {
 res.status(400).json({
success: false,
message: error.message

 })   
}
}