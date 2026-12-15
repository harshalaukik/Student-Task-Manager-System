const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    username:{
        type:String,
       required:[true,"Username is required"],
       unique:[true,"Username is must be unique"] 
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"Email must be unique"],
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:[true,"Password is required"]

    },
  createdAt: {
    type: Date,
    default: Date.now
  }


});

const User = mongoose.model("User", userSchema);

module.exports = User;