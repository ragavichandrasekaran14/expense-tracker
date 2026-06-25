const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("========== DEBUG ==========");
    console.log("MONGO_URI:", process.env.MONGO_URI);
    console.log("===========================");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ Error connecting to MongoDB");
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;