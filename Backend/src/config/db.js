
import mongoose from "mongoose";

async function connectDB() {
  try {
    console.log("Connecting to MongoDB...");

    const DbConnection = await mongoose.connect(process.env.MONGO_URL);

    console.log(
      `Database Connected Successfully: ${DbConnection.connection.host}`
    );
  } catch (error) {
    console.error("Database Connection Failed:", error.message);
    process.exit(1);
  }
}

export default connectDB;
