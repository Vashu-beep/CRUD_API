import mongoose from "mongoose";

const connectDB = async (DATABASE_URL) => {
  try {
    const DB_OPTION = {
      DBName: "crud",
    };
    await mongoose.connect(DATABASE_URL, DB_OPTION);
    console.log("connection successful");
  } catch (error) {}
};

export default connectDB;
