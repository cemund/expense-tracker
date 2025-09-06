import React, { useState } from "react";

function ManageBanksModal({ setIsModalOpen, banks, addBank }) {
  const [newBankName, setNewBankName] = useState("");
  const [newInitialAmount, setNewInitialAmount] = useState("");

  const handleAddBankSubmit = (e) => {
    e.preventDefault();
    if (newBankName.trim() === "" || newInitialAmount === "") {
      // You can replace this with a more sophisticated in-modal message
      console.error("Bank name and initial amount are required.");
      return;
    }
    addBank(newBankName, +newInitialAmount);
    setNewBankName("");
    setNewInitialAmount("");
  };

  return (
    <div className="fixed inset-0 bg-gray-600/75 flex items-center justify-center p-4">
      <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full text-gray-800">
        {/* Close button */}
        <button
          onClick={() => setIsModalOpen(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 transition-colors duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <h3 className="text-xl font-bold mb-4">Manage Banks</h3>

        {/* Form to add a new bank */}
        <form onSubmit={handleAddBankSubmit} className="space-y-4 mb-6">
          <input
            type="text"
            placeholder="Bank Name (e.g., Checking)"
            value={newBankName}
            onChange={(e) => setNewBankName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
          />
          <input
            type="number"
            placeholder="Initial Balance"
            value={newInitialAmount}
            onChange={(e) => setNewInitialAmount(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
          />
          <button
            type="submit"
            className="w-full py-2 px-6 rounded-lg font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors duration-200"
          >
            Add Bank
          </button>
        </form>

        {/* Display list of banks */}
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
    </div>
  );
}

export default ManageBanksModal;
