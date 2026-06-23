const mongoose = require ("mongoose")

const driverSchema = new mongoose.Schema(

{

     name: {
      type: String,
      required: true,
      unique: false,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    licenseNumber: {
      type: String,
      required: true,
      unique: true,
    },

    vehicleType: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      unique: true,
    },
    vehiclePlateNumber: {
      type: String,
      required: true,
      unique: false,
    },

    isAvailable: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },
  },
  {timestamps: true},

)
module.exports = mongoose.model("Driver", driverSchema)