import dotenv from "dotenv";
dotenv.config();
console.log("DEBUG ENV KEY =", process.env.GROQ_API_KEY);

import express from "express";
import cors from "cors";
import reviewRoute from "./routes/reviewRoute.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/review", reviewRoute);

app.get("/", (req,res)=>res.send("Backend OK"));

const port = process.env.PORT || 5000;
app.listen(port, ()=>console.log("Server running on", port));
