import jwt from "jsonwebtoken"


const authUser = async (req, res, next) => {

    const token = req.headers.token;

    if (!token) {
        res.json({ success: false, message: "Not Authorized Login again" })
    }

    try {
        const decoded_token = jwt.verify(token, process.env.JWT_SECRET)
        req.userId = decoded_token.id
        next()
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }


}
export default authUser;