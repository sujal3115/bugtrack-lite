import express from "express";
import Issue from "../models/Issue.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const { status, priority, search } = req.query;
    const filter = {};
    if (status && status !== "All") filter.status = status;
    if (priority && priority !== "All") filter.priority = priority;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    res.status(200).json(issues);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, description, priority, status, category } = req.body;
    const issue = await Issue.create({ title, description, priority, status, category });
    res.status(201).json(issue);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!issue) return res.status(404).json({ message: "Issue not found" });
    res.status(200).json(issue);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid Issue ID" });
    }
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) return res.status(404).json({ message: "Issue not found" });
    res.status(200).json({ message: "Issue deleted successfully" });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid Issue ID" });
    }
    next(err);
  }
});

export default router;