const express = require("express")
const { getLoginDetails ,createLoginDetials} = require("../controller/loginController")
const router = express.Router()

router.post("/register",createLoginDetials)
router.post("/signin",getLoginDetails)
module.exports = router;