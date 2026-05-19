import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import appointmentRoutes from "./routes/appointmentRoutes.js";

dotenv.config();

const app = express();

/* MIDDLEWARE */
app.use(
  cors({
    origin: "*",
  })
);
app.use(express.json());

/* ROUTES */
app.use("/api/appointments", appointmentRoutes);

/* DATABASE */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* SERVER */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});