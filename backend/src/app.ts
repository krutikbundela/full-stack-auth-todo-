import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
import rateLimit from "express-rate-limit";
import router from "./routes/routes";
import helmet from "helmet";

const app = express();

dotenv.config();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    credentials: true,
  }),
);

app.use(express.urlencoded({ extended: true })); // Parses URL-encoded form payloads.
app.use(helmet()); // Adds security headers to responses.
app.use(express.json({ limit: "10kb" })); // Parses JSON payloads with a size limit of 10kb.
app.use(cookieParser());

app.use(
  rateLimit({
    // Basic abuse protection: limits repeated requests from same IP.
    // This protects auth endpoints and reduces accidental overload.
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later.",
    },
  }),
);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Routes
app.use("/api", router);

export default app;

//Youtube link for reference
//https://youtu.be/nHvf6P4cFCQ?si=EnBjP2XmbgB2SvmQ

// https://mailtrap.io/ ==> for sending test emails in development environment
