import { Request, Response, NextFunction } from "express";
import { Types } from "mongoose";
import { taskManagerService } from "../services/task.service";

export class taskManager {
  static async getTasks(req: Request, res: Response, next: NextFunction) {
    try {
      const tasks = await taskManagerService.getTasks();

      res
        .status(200)
        .json({ success: true, msg: "Here are your tasks", data: tasks });
    } catch (error) {
      next(error);
    }
  }
  static async getTask(req: Request, res: Response, next: NextFunction) {
    try {
      const taskId = new Types.ObjectId(req.params.id);
      const task = await taskManagerService.getTask({ taskId });

      res
        .status(200)
        .json({ success: true, msg: "Here is your task", data: task });
    } catch (error) {
      next(error);
    }
  }

  static async createTask(req: Request, res: Response, next: NextFunction) {
    try {
      const { title, description, due_date, status } = req.body;

      const task = await taskManagerService.createTask({
        title,
        description,
        due_date,
        status,
      });

      res.status(201).json({
        success: true,
        msg: "Your task is created successfully",
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateTask(req: Request, res: Response, next: NextFunction) {
    try {
      const taskId = new Types.ObjectId(req.params.id);
      const { title, description, due_date, status } = req.body;

      const task = await taskManagerService.updateTask({
        taskId,
        title,
        description,
        due_date,
        status,
      });

      res.status(200).json({
        success: true,
        msg: "Your task is updated successfully",
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteTask(req: Request, res: Response, next: NextFunction) {
    try {
      const taskId = new Types.ObjectId(req.params.id);

      const task = await taskManagerService.deleteTask({ taskId });

      res.status(200).json({
        success: true,
        msg: "Your task is deleted successfully",
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }
}
