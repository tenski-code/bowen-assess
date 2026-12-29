import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes.js'
import courseRoutes from './routes/course.routes.js'
import { connectDB } from './config/db.js'
import mongoose from 'mongoose'
import job from './config/cron.js'

const app = express()
const PORT = process.env.PORT || 5001

app.use(cors())
app.use(express.json({limit: '10mb'}))


app.get('/api/health',(_req,res) => {
    res.json({
        status:'ok',
        uptime:process.uptime(),
        timestamp:new Date().toISOString()
    })
})
app.use('/api/auth',authRoutes)

app.use('/api/courses',courseRoutes)


const startServer = async() => {
    try {
        if(process.env.NODE_ENV === 'production') job.start()
        await connectDB()
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB runtime error:', err.message);
        });
        app.listen(PORT,
            () => console.log('Server is running on Port:',PORT)
        ).on('error', (err) => {
            console.log('Failed to start the server')
            process.exit(1)
    })
    } catch (error) {
        process.exit(1)
    }
}


startServer()
