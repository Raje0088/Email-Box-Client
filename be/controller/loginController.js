const { loginModel } = require("../model/loginModel")
const bcrypt = require("bcrypt")

const createLoginDetials = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await loginModel.findOne({email:email})
        if(user){
            return res.status(200).json({message:"User already  exists"})
        }

        const hashPassword = await bcrypt.hash(password, 1)
        const result = await loginModel.create({
            email: email,
            password: hashPassword,
            confirmPassword: hashPassword,
        })

        console.log("user created successfully", result)
        res.status(200).json({ message: "User created successfully", result })
    } catch (err) {
        console.log("internal error", err)
        res.status(200).json({ message: "internal error", err: err.message })

    }
}

const getLoginDetails = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user  = await loginModel.findOne({email:email})
        if(!user) return res.status(404).json({message:"Email not exists"})
            // console.log("user",user.password,user)
        const ispasswordMatch  =await  bcrypt.compare(password,user.password);

        if(!ispasswordMatch){
           return res.status(401).json({message:"Invalid password"})
        }


        console.log("SignIn successfully")
        res.status(200).json({ message: "SignIn successfully", email:user.email })
    } catch (err) {
        console.log("internal error", err)
        res.status(200).json({ message: "internal error", err: err.message })

    }
}
module.exports = { createLoginDetials ,getLoginDetails}