import React from "react";

function Modal(message, setIsModalOpen) {
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full text-center">
        <p className="text-lg font-medium text-gray-800 mb-4">{message}</p>
        <button
          onClick={() => setIsModalOpen(false)}
          className="bg-teal-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-600 transition-colors duration-200"
        >
          OK
        </button>
      </div>
    </div>
  );
}
export default Modal;
