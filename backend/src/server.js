import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import convertRoutes from "./routes/convert.routes.js"

dotenv.config()
const PORT = process.env.PORT || 3000

const app = express()
app.use(express.json({ limit: "1mb" }));

app.use(cors({
    origin:process.env.CLIENT_URL || "http://localhost:5173",
    credentials:true,
}))

app.use("/api/convert", convertRoutes);

app.listen(PORT,()=>{
    console.log(`Server started on port ${PORT}`)
})
