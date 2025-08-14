const mongoose = require('mongoose')
require('dotenv/config');   // this is done because  dontenv.config is same  as it

 
const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL)
        console.log("DB Connected")
    } catch (err) {
        console.log("DB Not Connected",err)
    }
}

module.exports = connectDB

