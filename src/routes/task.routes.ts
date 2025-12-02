import { Router, Request, Response } from "express";
import { taskManager } from "../controllers/task.controller";

const router = Router();

router.get("/", taskManager.getTasks);
router.get("/:id", taskManager.getTask);
router.post("/", taskManager.createTask);
router.put("/:id", taskManager.updateTask);
router.delete("/:id", taskManager.deleteTask);

export default router;
