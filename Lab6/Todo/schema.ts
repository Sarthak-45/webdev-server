import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
const todoSchema = new mongoose.Schema({
  _id: { type: String, default: uuidv4 },
  title: String,
  description: String,
  due: String,
  completed: { type: Boolean, default: false },
}, { collection: "todos" });
export default todoSchema;
