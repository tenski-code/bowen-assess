import { verifyToken } from "../utils/token.js";
import User from "../models/user.model.js";
export async function requireAuth(req,res,next){
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer') ? header.split(' ')[1] : null
    if(!token){
        return res.status(400).json({message:'Bearer token not found'})
    }

    let decoded
    try {
        decoded = verifyToken(token)

    } catch (error) {
        console.log('Invalid or expired token',error)
        return res.status(400).json({message:'Invalid Token'})
    }

    const user = await User.findById(decoded?.id)

    if(!user){
        return res.status(400).json({message:"User not found"})
    }

    if(!user.isActive){
        return res.status(400).json({message:'Account is deactivated. Contact Support'})
    }

    req.user = user

    next()
}