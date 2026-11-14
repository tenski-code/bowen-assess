import 'dotenv/config'
import { connect } from "mongoose";

export async function connectDB(){
    try {
        if(!process.env.MONGO_URI){
            throw new Error('MONGO_URI is missing in the .env file');
        }
        const conn = await connect(process.env.MONGO_URI)
        console.log('Connect to db successfully')
        return conn
    } catch (error) {
        console.log('couldnt connect to Database',error.message)
        throw error
        
    }
}