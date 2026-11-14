import User from "../models/user.model.js"
export async function requireMatric(req,res,next) {
    try {
        const matric = req.user.matricNo

        if(!matric){
            return res.status(400).json({message:'You need to log in to your portal'})
        }

        next()

    } catch (error) {
        console.log('Invalid or expired portal session')
        res.status(400).json({message:'Invalid Token'})
    }
}