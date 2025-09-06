import React from "react";

function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold mb-4">Transaction History</h2>
      <ul className="space-y-3">
        {transactions.length > 0 ? (
          transactions.map((transaction) => (
            <li
              key={transaction.id}
              className={`relative flex justify-between items-center p-4 rounded-lg shadow-sm border-r-4 ${
                transaction.amount > 0 ? "border-green-500" : "border-red-500"
              } bg-gray-50 hover:bg-gray-100 transition-colors duration-200`}
            >
              <div className="flex flex-col">
                <span className="text-gray-700 font-medium">
                  {transaction.text}
                </span>
                {/* Display the formatted date here */}
                <span className="text-sm text-gray-500 mt-1">
                  {new Date(transaction.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <span className="text-gray-600 font-bold">
                ₱{transaction.amount.toFixed(2)}
              </span>
              <button
                onClick={() => deleteTransaction(transaction.id)}
                className="absolute -left-3 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                aria-label="Delete transaction"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.728-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </li>
          ))
        ) : (
          <p className="text-center text-gray-500 italic">
            No transactions yet. Add one below!
          </p>
        )}
      </ul>
    </div>
  );
}

export default TransactionList;
