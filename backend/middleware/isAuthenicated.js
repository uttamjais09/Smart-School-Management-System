import jwt from "jsonwebtoken"
import User from "../models/UserModel.js"

const isAuth = async (req,res,next) => {
    try {
        const token = req.cookies.token
        if(!token)
            return res.status(401).json({
            success : false ,
             message : " user doesn't have valid token"
        })
        const decode = jwt.verify(token , process.env.SECRET_KEY)
        if(!decode)
            return res.status(404).json({
            success : false ,
            message : "Not a valiid user "
        })
        const user = await User.findById(decode.userId)
        if(!user)
            return res.status(404).json({
                success : false ,
                message : " user not verify"
        })
        req.user = user
        next()
        
    } catch (error) {
      console.log("user not verify:", error.message)
        return res.status(500).json({
            success : false ,
            message : "server error"
        })
        
        
    }
}
export default isAuth