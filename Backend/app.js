import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

const app = express();

dotenv.config();

const allowedOrigins = ["http://localhost:5173"];

app.use(express.json());

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.get("/api/test", (req, res) => {
  res.send("Backend is live and working!");
});

import auth from "./route/auth.js";
app.use("/auth", auth);

export { app };
