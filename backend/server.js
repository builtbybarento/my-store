import express from "express" ///need to list type as module in package to use this syntax
import dotenv from "dotenv"
import authRoutes from "./routes/auth.route.js"

import { connectDB } from "./lib/db.js"

dotenv.config()
const app = express()
const PORT = process.env.PORT || 5003

app.use(express.json()) //json parser
app.use("/api/auth", authRoutes)

app.listen(PORT, ()=> {
    console.log("Server running on port " + PORT)

    connectDB()
})