import { z } from "zod";
import Task from "../models/tasks.model";
import { taskSchema } from "../utils/schemas";
import { Types } from "mongoose";

type taskIdType = { taskId: Types.ObjectId };
type taskInput = z.infer<typeof taskSchema>;
type taskInputUpdate = Required<taskInput> & taskIdType;

export class taskManagerService {
  static async getTasks() {
    try {
      const tasks = await Task.find();

      return tasks;
    } catch (error) {
      throw error;
    }
  }

  static async getTask({ taskId }: taskIdType) {
    try {
      const task = await Task.findById(taskId);
      if (!task) {
        const err = new Error("No task found") as Error & { status?: number };
        err.status = 404;
        throw err;
      }
      return task;
    } catch (error) {
      throw error;
    }
  }

  static async createTask({ title, description, due_date, status }: taskInput) {
    try {
      const task = new Task({ title, description, due_date, status });

      await task.save();

      return task;
    } catch (error) {
      throw error;
    }
  }

  static async updateTask({ taskId, ...updateData }: taskInputUpdate) {
    try {
      const filteredData = Object.fromEntries(
        Object.entries(updateData).filter(([_, val]) => val !== undefined)
      );

      const task = await Task.findByIdAndUpdate(
        taskId,
        { $set: filteredData },
        { new: true, runValidators: true }
      );
      if (!task) {
        const err = new Error("No task found") as Error & { status?: number };
        err.status = 404;
        throw err;
      }

      return task;
    } catch (error) {
      throw error;
    }
  }

  static async deleteTask({ taskId }: taskIdType) {
    try {
      const task = await Task.deleteOne(taskId);
      if (!task) {
        const err = new Error("No task found") as Error & { status?: number };
        err.status = 404;
        throw err;
      }

      return task;
    } catch (error) {
      throw error;
    }
  }
}
