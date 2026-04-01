const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("MongoDB connection error: MONGO_URI is not set in backend/.env");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    if (error.code === "ECONNREFUSED" || /ECONNREFUSED/i.test(String(error.message))) {
      console.error("");
      console.error("Nothing is accepting connections on your MongoDB address (often 127.0.0.1:27017).");
      console.error("Fix one of these:");
      console.error("  1) Start MongoDB locally (Windows: Services → MongoDB, or run mongod).");
      console.error("  2) Use MongoDB Atlas: set MONGO_URI in backend/.env to your cluster connection string.");
      console.error("");
    }
    process.exit(1);
  }
};

module.exports = connectDB;
