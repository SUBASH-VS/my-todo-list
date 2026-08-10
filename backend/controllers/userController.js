import userModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


//create token using userId
const createToken = async (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)
}


//Route for User Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            res.json({ success: false, message: "User Doesn't exist, SignIn please" })
        }
        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
            const token = await createToken(user._id)
            res.json({ success: true, token })
        } else {
            res.json({ success: false, message: "Incorrect Password" })
        }
    } catch (error) {

        console.log(error)
        res.json({ success: false, message: error.message })

    }
}


//Route for User Register
const registerUser = async (req, res) => {

    try {
        const { name, email, password } = req.body;

        //User already exit
        const exist = await userModel.findOne({ email });
        if (exist) {
            return res.json({ success: false, message: "User Already Exist" })
        }

        //Email Validating and strong Password
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter the valid email" })
        }
        if (password.length < 8) {
            return res.json({ success: false, message: "Password must be stronger" })
        }

        //salt and hashing the password and store it on db
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        })
        const user = await newUser.save()

        const token = await createToken(user._id)
        res.json({ success: true, token })


    } catch (error) {

        console.log(error)
        res.json({ success: false, message: error.message })

    }


}
export { registerUser, loginUser }