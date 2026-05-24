import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import dotenv from "dotenv";



const connectDB = async () => {
  try {
    const connectInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
    console.log("MongoDB connection successful ", connectInstance.connection.host);
  } catch (err) {
    console.log("MongoDB connection failed ", err);
    process.exit(1);
  }
};

export default connectDB;
