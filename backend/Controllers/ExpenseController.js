const UserModel = require("../Models/User");

const addTransaction = async (req, res) => {
  const { _id } = req.user;
  const { text, amount, type, date } = req.body;

  try {
    const newTransaction = {
      text,
      amount,
      type,
      createdAt: date ? new Date(date) : new Date()  // Store selected date or fallback to now
    };

    const userData = await UserModel.findByIdAndUpdate(
      _id,
      { $push: { expenses: newTransaction } },
      { new: true }
    );

    res.status(200).json({
      message: "Transaction added successfully",
      success: true,
      data: userData?.expenses
    });
  } catch (err) {
    return res.status(500).json({
      message: "Something went wrong",
      error: err,
      success: false
    });
  }
};

const getAllTransactions = async (req, res) => {
    const { _id } = req.user;
    console.log(_id, req.body)
    try {
        const userData = await UserModel.findById(_id).select('expenses');
        res.status(200)
            .json({
                message: "Fetched Expenses successfully",
                success: true,
                data: userData?.expenses
            })
    } catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err,
            success: false
        })
    }
}

const deleteTransaction = async (req, res) => {
    const { _id } = req.user;
    const expenseId = req.params.expenseId;
    try {
        const userData = await UserModel.findByIdAndUpdate(
            _id,
            { $pull: { expenses: { _id: expenseId } } },
            { new: true } // For Returning the updated documents
        )
        res.status(200)
            .json({
                message: "Expense Deleted successfully",
                success: true,
                data: userData?.expenses
            })
    } catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err,
            success: false
        })
    }
}

module.exports = {
    addTransaction,
    getAllTransactions,
    deleteTransaction
}