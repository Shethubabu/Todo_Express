import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import todoRoutes from "./routes/todo.routes";
import { getTodoById } from "./controllers/todo.controller";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.get("/",(req, res)=>{
    res.status(200).json(
        {
            success:true,
            message:"Todo Express API is Running",
            endpoints:{
                getAll:"GET /api/todos",
                getByID:"/api/todos/:id"
            }
        }
    )
})

app.use("/api/todos", todoRoutes);

export default app;