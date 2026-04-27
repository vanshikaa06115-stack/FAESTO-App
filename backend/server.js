import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodroute.js"
import userrouter from "./routes/userroute.js"
import 'dotenv/config'
import cartrouter from "./routes/cartroute.js"
import orderrouter from "./routes/orderroute.js"


// app config
const app = express()
const port = 4000


// middleware
app.use(express.json())  // parse all requests from frontend to backend
app.use(cors())  // access backend from any frontend


// Db connection
connectDB()


// api endpoint
app.use('/api/food', foodRouter)
app.use('/images', express.static('uploads'))
app.use('/api/user', userrouter)
app.use('/api/cart', cartrouter)
app.use('/api/order', orderrouter)

app.get("/", (req, res) => {   //http method to request data from server
    res.send("API WORKING")
})

app.listen(port, () => {   //run the experess server
    console.log(`server started on http://localhost:${port}`)
})


