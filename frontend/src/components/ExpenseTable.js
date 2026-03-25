import React from 'react';

const ExpenseTable = ({ expenses, deleteExpens }) => {
  return (
    <div className="expense-table-container">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Detail</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {expenses.length > 0 ? (
            expenses.map((expense) => (
              <tr key={expense._id}>
                <td>{expense.text}</td>
                <td style={{ color: expense.amount > 0 ? 'green' : 'red' }}>
                  ₹{Math.abs(expense.amount)}
                </td>
                <td>{expense.amount > 0 ? 'Income' : 'Expense'}</td>
                <td>
                  {expense.createdAt
                    ? new Date(expense.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })
                    : 'N/A'}
                </td>
                <td>
                  <button className="delete-btn" onClick={() => deleteExpens(expense._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;

