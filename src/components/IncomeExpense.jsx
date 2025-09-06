import React from "react";

function IncomeExpense({ total, income, expenses, banks }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <h2 className="text-xl font-semibold mb-2">Your Balance</h2>
      <h1 className="text-4xl font-bold text-gray-800">₱{total}</h1>
      <div className="grid grid-cols-2 gap-4 mt-6 mb-6">
        <div className="bg-green-100 p-4 rounded-lg flex flex-col items-center">
          <h3 className="text-md uppercase font-bold text-green-700">Income</h3>
          <p className="text-2xl font-semibold text-green-600 mt-1">
            ₱{income}
          </p>
        </div>
        <div className="bg-red-100 p-4 rounded-lg flex flex-col items-center">
          <h3 className="text-md uppercase font-bold text-red-700">Expense</h3>
          <p className="text-2xl font-semibold text-red-600 mt-1">
            ₱{expenses}
          </p>
        </div>
      </div>
      <div className="space-y-2 max-h-40 overflow-y-auto">
        <h4 className="text-lg font-semibold border-b pb-2">Your Accounts</h4>
        {banks.length > 0 ? (
          <ul className="list-none p-0">
            {banks.map((bank) => (
              <li
                key={bank.id}
                className="flex justify-between items-center py-2 px-3 bg-gray-100 rounded-lg mb-1"
              >
                <span className="font-medium">{bank.name}</span>
                <span className="text-sm text-gray-600">
                  ${bank.initialBalance.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 text-center">
            No banks added yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default IncomeExpense;
