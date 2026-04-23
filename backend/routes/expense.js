const express = require("express");
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");

const router = express.Router();

// Add
router.post("/expense", auth, async (req, res) => {
  const expense = new Expense({
    userId: req.user.id,
    ...req.body
  });

  await expense.save();
  res.json(expense);
});

// Get
router.get("/expenses", auth, async (req, res) => {
  const expenses = await Expense.find({ userId: req.user.id });
  res.json(expenses);
});

// Delete
router.delete("/expense/:id", auth, async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// Update
router.put("/expense/:id", auth, async (req, res) => {
  const updated = await Expense.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

module.exports = router;