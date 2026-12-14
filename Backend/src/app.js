
import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import todoRoutes from "./routes/todo.route.js";
import userRoutes from "./routes/user.route.js";
import cors from "cors";

dotenv.config({ path: "./.env" });

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://task-flow-nu-one-72.vercel.app",
];

const corsOptions = {
  origin: (origin, callback) => {
    const isVercelPreview =
      origin &&
      /^https:\/\/task-flow-[a-z0-9-]+-barnadeep-mondal-s-projects\.vercel\.app$/.test(origin);

    if (
      !origin ||
      allowedOrigins.includes(origin) ||
      isVercelPreview
    ) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.disable("x-powered-by");

// Root Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TaskFlow Backend is Running Successfully!",
  });
});

// API Routes
app.use("/api/v1/todos", todoRoutes);
app.use("/api/v1/users", userRoutes);

// Database Connection
connectDB();

const Port = process.env.PORT || 8000;

app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});
