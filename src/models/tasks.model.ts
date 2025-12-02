import mongoose from "mongoose";
import { taskType } from "../types/types";

const taskSchema = new mongoose.Schema<taskType>(
  {
    title: {
      type: String,
      required: [true, "You must give a title for the task"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    due_date: {
      type: Date,
      required: [true, "You should give a due date for the task"],
    },
    status: {
      type: String,
      enum: ["ongoing", "finished"],
      default: "ongoing",
    },
  },
  { timestamps: true }
);

const Task = mongoose.model<taskType>("Task", taskSchema);

export default Task;
