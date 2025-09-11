const mongoose = require("mongoose")


const emailSchema = new mongoose.Schema({
    emailBy_db:String,
    emailTo_db:String,
    subject_db:String,
    text_db:String,
    markAsRead_db:{type:Boolean, default:false},
    important_db:{type:Boolean, default:false},
},{timestamps:true})

const emailModel = mongoose.model("emailModel",emailSchema)

module.exports = {emailModel}