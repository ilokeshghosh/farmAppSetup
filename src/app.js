import express from 'express'
import cors from 'cors'

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({ limit: '16kb' }))
app.use(express.urlencoded({extended:true, limit:'16kb'}))

// import routes

import fertilizerRouter from './routes/fertilizer.route.js'

// use routes
app.use('/api/v1/fertilizer', fertilizerRouter)

export { app }