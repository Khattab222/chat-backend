
import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import http from "http"
import { connectDB } from "./config/db.js"
import authRoutes from "./routes/auth.routes.js"
dotenv.config()

const PORT = process.env.PORT || 3000
const app = express()
app.use(cors())
app.use(express.json())
app.use("/auth",authRoutes)
app.get('/', (req, res) => res.send('Hello World!'))
const server = http.createServer(app)
// Connect to MongoDB before starting the server
connectDB().then(() => {
    server.listen(PORT, () => console.log(`Server running on port ${PORT}!`))
}).catch((error) => {
    console.error('Failed to connect to MongoDB:', error)
    process.exit(1)
})