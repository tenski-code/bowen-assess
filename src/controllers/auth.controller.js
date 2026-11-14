import User from '../models/user.model.js'
import { signToken } from '../utils/token.js'
import { comaparePassword,hashPassword } from '../utils/hashPassword.js'

export async function signUp(req,res) {
    let {email, password} = req.body

    if (!email || !password){
        return res.status(400).json({message:'Email and password Required'})
    }

    email = email.trim()
    password = await hashPassword(password)

    let user = await User.findOne({email})
    if(user){
        return res.status(400).json({message:'user with this email already exists'})
    }

    user = User({email,password})
    try {
        const newUser = await user.save()

        const token = signToken({id:newUser._id})

        res.status(200).json({message:'User created successfully',token,user})

    } catch (error) {
        console.log('error:',err)
        res.status(500).json({error:'User registration failed. Please try again'})
    }
}



export async function login(req,res) {
    let {email, password} = req.body

    if (!email || !password){
        return res.status(400).json({message:'Email and password Required'})
    }

    email = email.trim().toLowerCase()

    try {
        let user = await User.findOne({email}).select('+password')

        if(!user){
            return res.status(400).json({message:'Invalid email or password'})
        }

        console.log(user)
        const isValid = await comaparePassword(password,user.password)

        if(!isValid){
            return res.status(400).json({message:'Invalid email or password'})
        }

        if(!user.isActive){
            return res.status(400).json({message:'Account is deactivated. Contact Support'})
        }

        const token = signToken({id:user._id})

        res.status(200).json({message:'User logged in successfully',token,user})

    } catch (error) {
        console.log('error:',error)
        res.status(500).json({error:'User login failed. Please try again'})
    }  
}


export async function getUser(req,res) {
    try {
        if(!req.user._id){
            return res.json({isLoggedIn:false})
        }
        const user = await User.findById(req.user._id)
        res.json({isLoggedIn:true,user:user})
    } catch (error) {
        console.log('Cannot get current User', error)
        res.status(500).json({error:'Internal server error'})
    }
}

export async function deleteUser(req,res) {
    try {
        if(!req.user._id){
            return res.json({isLoggedIn:false,error:'couldnt find users id'})
        }
        await User.findByIdAndDelete(req.user._id)
        res.status(200).json({message:'User deleted successfully'})
    } catch (error) {
        console.log('Could not delete User', error)
        res.status(500).json({error:'Internal server error'})
    }
}