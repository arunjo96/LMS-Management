import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./src/config/Db.js";

import authRouter from "./src/routes/authRoutes.js";
import userRouter from "./src/routes/userRoutes.js";




const app = express();
const PORT = process.env.PORT || 5000;


// ================= Middleware =================

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ================= Health Check =================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 LMS Backend Running Successfully",
  });
});

// ================= Routes =================

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ================= Start Server =================

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server Failed");
    console.error(error);
    process.exit(1);
  }
};

startServer();
