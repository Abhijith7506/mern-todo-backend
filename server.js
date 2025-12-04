import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js";


dotenv.config({ path: "./.env" });
console.log("Loaded MONGO_URI:", process.env.MONGO_URI);
const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/todos", todoRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
