import mongoose from "mongoose";

if (!process.env.MONGO_URI) {
  throw new Error('Invalid/Missing environment variable: "MONGO_URI"');
}

const uri = process.env.MONGO_URI;
let isConnected = false; // Track the connection state

// Function to connect to MongoDB using Mongoose
export async function connectDB() {
  if (isConnected) {
    console.log("Already connected to MongoDB");
    return;
  }
  try {
    await mongoose.connect(uri, {
      // These options are default as of Mongoose 6.x
      dbName: process.env.DB_NAME, // If you have a specific DB name, set it here
    });
    isConnected = true;
    console.log("Successfully connected to MongoDB");
  } catch (err: any) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

// Function to close the connection (optional)
export async function closeDB() {
  if (isConnected) {
    await mongoose.disconnect();
    isConnected = false;
    console.log("Disconnected from MongoDB.");
  }
}
