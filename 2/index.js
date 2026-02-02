import express from 'express'
import dotenv from 'dotenv'
import router from './src/routers/index.js'
import connectdb from './src/config/mongodb.config.js'
import mongoose from 'mongoose'
import doc from './swagger.js'


const app = express()
app.use(express.json())

// dotenv
dotenv.config()

// connection database mongo
connectdb()

// sanity check
app.get('/', (req, res)=> {
    return res.json({
        success: true,
        message: 'backend is running well'
    })
})

//  health check
app.get('/health', (req, res)=> {
    res.json({
        status: 'ok',
        db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    })
})

app.use(router)

// swagger
doc(app)

app.listen(3000, ()=> {
    console.log('server is running');
})