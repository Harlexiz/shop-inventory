import express from 'express'
import cors from 'cors'
import cookieParser  from 'cookie-parser'
import 'dotenv/config'
import connectDB from './src/config/connectDB.js'
import shopRouter from './src/routes/shopRoutes.js'
import authRouter from './src/routes/userRoutes.js'
import productRouter from './src/routes/productRoutes.js'
import stockRouter from './src/routes/stockRoutes.js'




const app = express()
app.use(express.json())
// app.use(express.urlencoded())
app.use(cookieParser())

app.use(cors({
    origin: ['http://localhost:5173'],
    credentials: true
}))

connectDB()


const PORT = process.env.PORT || 3000


app.get('/', (req, res)=>{
    console.log("Requst Made to this server")
    res.json({message: "The App is working fine"})
})

//  Routes

app.use('/api/shop', shopRouter)
app.use('/api/auth', authRouter)
app.use('/api/products', productRouter)
app.use('/api/stock', stockRouter)


app.listen(PORT, ()=>{
    console.log("App is running on PORT ", PORT)
})