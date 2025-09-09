const mongoose = require("mongoose")


const emailSchema = new mongoose.Schema({
    subject_db:String,
    emailTo_db:String,
    text_db:String,
    markAsRead_db:{type:Boolean, default:false},
    important_db:{type:Boolean, default:false},
},{timestamps:true})

const emailModel = mongoose.model("emailModel",emailSchema)

module.exports = {emailModel}