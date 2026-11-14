import 'dotenv/config'
import jwt from "jsonwebtoken";

export function signToken(payload){
    return jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN})
}

export function verifyToken(payload){
    return jwt.verify(payload,process.env.JWT_SECRET)
}