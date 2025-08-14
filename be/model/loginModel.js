const mongoose = require("mongoose")

const loginSchema = new  mongoose.Schema({
    email:String,
    password:String,
    confirmPassword:String,
})

const loginModel = mongoose.model("loginmodel",loginSchema)

module.exports = {loginModel}
