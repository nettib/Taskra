import { Document } from "mongoose";

export interface taskType extends Document {
  title: string;
  description: string;
  due_date: Date;
  status: "ongoing" | "finished";
}
