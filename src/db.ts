// db.ts
import mongoose, { model, Schema } from "mongoose";
import dotenv from "dotenv";

// Load .env
dotenv.config();

const MONGO_URL = process.env.MONGO_URL as string;

mongoose.connect(MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// TypeScript interface for User
export interface IUser {
  username: string;
  password: string;
}

// User schema
const userSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

export const userModel = model<IUser>("user", userSchema);
