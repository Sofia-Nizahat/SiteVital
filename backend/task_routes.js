import express from "express";
import mongoose from "mongoose";
import { Task,seedTasks } from "./models/task.js";
import UserModel from "./models/user_schema.js";
const router=express.Router();


router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks); 
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.use(express.Router());
router.post("/api/tasks/check/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    const { userAnswer,userId } = req.body;

    const regex = new RegExp(task.regex);
    const isCorrect = regex.test(userAnswer);

   if (isCorrect) {
  await UserModel.findByIdAndUpdate(req.user._id, {
    $inc: { points: task.points },
    $push: {
      completedTasks: {
        taskId: task._id,
        pointsEarned: task.points
      }
    }
  });
}


    res.json({ correct: isCorrect, points: task.points });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;