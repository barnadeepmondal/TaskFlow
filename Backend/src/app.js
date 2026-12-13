
import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import todoRoutes from "./routes/todo.route.js";
import userRoutes from "./routes/user.route.js";
import cors from "cors";

dotenv.config({ path: "./.env" });

const app = express();

const allowOrigins = [
  "http://localhost:5173",
  "https://todo-redux-psi-three.vercel.app"
];

app.use(
  cors({
    origin: allowOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.disable("x-powered-by");

app.use("/api/v1/todos", todoRoutes);
app.use("/api/v1/users", userRoutes);

connectDB();

const Port = process.env.PORT || 8000;

app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});
