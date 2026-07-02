const Expense = require("../models/expense");

exports.addExpense = async (req, res) => {
  try {
    const expense = await Expense.create(req.body);

    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

exports.getExpenses = async (req, res) => {
  try {
    const expenses =
      await Expense.findAll();

    res.json(expenses);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

exports.deleteExpense =
  async (req, res) => {
    try {
      const id = req.params.id;

      const expense =
        await Expense.findByPk(id);

      if (!expense) {
        return res.status(404).json({
          message:
            "Expense not found"
        });
      }

      await expense.destroy();

      res.json({
        message:
          "Expense deleted"
      });
    } catch (err) {
      res.status(500).json({
        message: err.message
      });
    }
  };

// Bonus - Edit Expense
exports.updateExpense =
  async (req, res) => {
    try {
      const expense =
        await Expense.findByPk(
          req.params.id
        );

      if (!expense) {
        return res.status(404).json({
          message:
            "Expense not found"
        });
      }

      await expense.update(
        req.body
      );

      res.json({
        message:
          "Expense updated"
      });
    } catch (err) {
      res.status(500).json({
        message: err.message
      });
    }
  };