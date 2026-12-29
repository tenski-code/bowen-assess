import User from "../models/user.model.js"
import { getPortalSession } from "../utils/sshubsession.js"

export async function requireMatric(req,res,next) {
    try {
        const user = await User.findById(req.user._id)
        const {password,isLoggedIn} = getPortalSession(user._id)

        if (password === null || isLoggedIn === null) {
            return res.status(401).json({ 
                error: 'Invalid or expired portal session. Please log in again.' 
            });
        }

        if(!user || !user.matricNo || !isLoggedIn || !password ){
            return res.status(400).json({message:'You need to log in to your portal'})
        }

    } catch (error) {
        console.log('Invalid or expired portal session',error)
        res.status(400).json({message:'Invalid Token'})
    }

    next()
}