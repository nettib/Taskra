import { refine, z } from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .min(1)
    .refine((title) => title.length >= 1, { message: "Title is required" }),
  description: z.string().optional(),
  due_date: z.date().min(new Date()),
  status: z.enum(["ongoing", "finished"]).optional(),
});
