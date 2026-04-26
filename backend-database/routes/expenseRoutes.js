import express from 'express';
import Expense from '../models/Expense.js';

const router = express.Router();

// @desc    Add an expense
// @route   POST /api/expenses
router.post('/', async (req, res) => {
  try {
    const { farmerId, category, description, amount, date } = req.body;

    const expense = await Expense.create({
      farmerId,
      category,
      description,
      amount,
      date
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all expenses for a farmer
// @route   GET /api/expenses/:farmerId
router.get('/:farmerId', async (req, res) => {
  try {
    const expenses = await Expense.find({ farmerId: req.params.farmerId }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete an expense
// @route   DELETE /api/expenses/:id
router.delete('/:id', async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (expense) {
      await expense.deleteOne();
      res.json({ message: 'Expense removed' });
    } else {
      res.status(404).json({ message: 'Expense not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
