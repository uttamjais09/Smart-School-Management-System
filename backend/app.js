import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"

import connectDB from "./utils/db.js"
import userRoutes from "./routes/userRoutes.js"
import adminRoute from './routes/adminRoute.js'

dotenv.config()
connectDB()

const app = express()
const port = process.env.PORT || 3000 

// middleware
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(cookieParser())

const corsOption = {
    origin : "http://localhost:5173",
    credentials : true 
}
app.use(cors(corsOption))

app.use('/api/user',userRoutes)
app.use('/api/admin',adminRoute)


app.listen(port , (error)=>{
    if(error)
        console.error(error)
    console.log(`server is running on http://localhost:${port}`)
})
