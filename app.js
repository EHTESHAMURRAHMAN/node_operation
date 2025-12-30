import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./Modules/Authentication.js";
import khataRoutes from "./Modules/khatabook.js";

dotenv.config();

const app = express();
app.use(express.json());

mongoose
    .connect(process.env.MONGO_CONNECT)
    .then(() => console.log("MongoDB Connected ✅"))
    .catch(err => console.error("MongoDB connection error:", err));

app.use("/api", authRoutes);
app.use("/api", khataRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
    console.log("TEST URI:", process.env.MONGO_CONNECT);
});