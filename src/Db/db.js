const mongoose = require("mongoose");

const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://manav:eivjw9904f3Z8bbw@backend-mongo-db.ynetc4v.mongodb.net/libary";

const connectDB = async () => {
  await mongoose.connect(MONGO_URI);
  console.log("MongoDB connected");
};

module.exports = connectDB;
