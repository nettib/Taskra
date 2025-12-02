import mongoose from "mongoose";
import { DB_URI } from "../config/env";

const connectToDB = async (runServer: () => void): Promise<void> => {
  try {
    if (!DB_URI) {
      throw new Error("DB_URI not found");
    }
    await mongoose.connect(DB_URI);
    console.log("Connected to the database");
    if (runServer) runServer();
  } catch (error: any) {
    console.log(error);
  }
};

export default connectToDB;
