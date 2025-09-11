const express = require("express")
const { getLoginDetails ,createLoginDetials} = require("../controller/loginController")
const {sendEmail , getEmail,createBookmark,createMarkasRead,deleteEmail,getSendEmail} = require("../controller/sendEmailController")
const router = express.Router()

router.post("/register",createLoginDetials)
router.post("/signin",getLoginDetails)
router.post("/send-mail", sendEmail)
router.get("/get-email",getEmail)
router.put("/bookmark/:id",createBookmark)
router.put("/markasread/:id",createMarkasRead)
router.put("/delete/:id",deleteEmail)
router.get("/mail-sendby/:id",getSendEmail)


module.exports = router;