const express = require("express")
const app = express()
const connectDB = require("./config/config")
const bodyParser = require("body-parser")
const userRoutes = require("./route/userRoute")
const morgan = require("morgan")
const cors = require('cors')
require('dotenv/config');

app.use(cors());
app.use(bodyParser.json())
app.use(morgan('dev'))
app.use("/user", userRoutes)

connectDB();
app.listen(3000, () => {
    console.log("server running on port 3000")
}) 