import React, { useState, useEffect } from "react";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import IncomeExpense from "./components/IncomeExpense";
import Header from "./components/Header";
import Modal from "./components/Modal";
import { getFormattedDate } from "./utils/DateUtils";
import ManageBanksModal from "./components/ManageBanksModal";

// Main App component containing all logic and sub-components
const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [banks, setBanks] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(getFormattedDate());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isManageBanksModalOpen, setIsManageBanksModalOpen] = useState(false);
  const [message, setMessage] = useState("");

  // Calculate balance, income, and expenses
  const amounts = transactions.map((transaction) => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  const expenses = (
    amounts.filter((item) => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1
  ).toFixed(2);

  // Load transactions from localStorage on initial render
  useEffect(() => {
    try {
      const storedTransactions = JSON.parse(
        localStorage.getItem("transactions")
      );
      if (storedTransactions) {
        setTransactions(storedTransactions);
      }
    } catch (error) {
      console.error("Failed to load transactions from localStorage:", error);
    }
  }, []);

  // Save transactions to localStorage whenever the transactions state changes
  useEffect(() => {
    try {
      localStorage.setItem("transactions", JSON.stringify(transactions));
    } catch (error) {
      console.error("Failed to save transactions to localStorage:", error);
    }
  }, [transactions]);

  // Function to show a custom message modal instead of alert()
  const showMessage = (msg) => {
    setMessage(msg);
    setIsModalOpen(true);
  };

  // Function to handle form submission
  const addTransaction = (e) => {
    e.preventDefault();

    if (text.trim() === "" || amount.trim() === "") {
      showMessage("Please add both a description and an amount.");
      return;
    }

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text,
      date,
      amount: +amount,
    };

    setTransactions([newTransaction, ...transactions]);
    setText("");
    setAmount("");
    setDate(getFormattedDate());
  };

  // Function to handle form submission
  const addBank = (name, initialBalance) => {
    const newBank = {
      id: Math.floor(Math.random() * 100000000),
      name,
      initialBalance,
    };

    setBanks([newBank, ...banks]);
  };

  // Function to delete a transaction
  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== id)
    );
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans antialiased text-gray-800">
      <div className="container mx-auto p-4 md:p-8 max-w-lg">
        {/* Header */}
        <Header />

        <div>
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsManageBanksModalOpen(true);
            }}
          >
            Manage Banks
          </button>
        </div>

        {/* Balance & Summary Section */}
        <IncomeExpense
          total={total}
          income={income}
          expenses={expenses}
          banks={banks}
        />

        {/* Add Transaction Section */}
        <AddTransaction
          addTransaction={addTransaction}
          text={text}
          setText={setText}
          amount={amount}
          setAmount={setAmount}
          date={date}
          setDate={setDate}
          banks={banks}
        />

        {/* Transaction History Section */}
        <TransactionList
          transactions={transactions}
          deleteTransaction={deleteTransaction}
        />

        {/* Custom Modal for Messages */}
        {isModalOpen && (
          <Modal message={message} setIsModalOpen={setIsModalOpen} />
        )}

        {/* Custom Modal for Messages */}
        {isManageBanksModalOpen && (
          <ManageBanksModal
            message={"test"}
            setIsModalOpen={setIsManageBanksModalOpen}
            banks={banks}
            addBank={addBank}
          />
        )}
      </div>
    </div>
  );
};

export default App;
