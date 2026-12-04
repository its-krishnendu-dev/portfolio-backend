
import mongoose from "mongoose";

// Connect to MongoDB Atlas
const connectDB = async () => {
  try {
    // Check whether MongoDB URI exists
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from .env file");
    }

    // Establish MongoDB connection
    const connection = await mongoose.connect(
      process.env.MONGODB_URI
    );

    console.log(
      `MongoDB Connected: ${connection.connection.host}`
    );

  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);

    // Stop the application if database connection fails
    process.exit(1);
  }
};

export default connectDB;
