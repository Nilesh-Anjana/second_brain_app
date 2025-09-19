//here we will be creating the user models and schemas
// then we will export these schemas to index.ts where they can be used to
// accesss the mongo db for all operations
import mongoose, { model, Schema } from "mongoose";
import dotenv from "dotenv";
// Load .env
dotenv.config();
const MONGO_URL = process.env.MONGO_URL;
mongoose.connect(MONGO_URL)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("MongoDB connection error:", err));
const userSchema = new Schema({
    username: { type: String, unique: true },
    password: String
});
export const userModel = model("user", userSchema);
//# sourceMappingURL=db.js.map