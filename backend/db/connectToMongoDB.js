// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ connectToMongoDB.js

// Load the dependencies used by this module.
import mongoose from "mongoose";

// Define connectToMongoDB.
const connectToMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB successfully!");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
  }
};

// Export connectToMongoDB for use elsewhere.
export default connectToMongoDB;
