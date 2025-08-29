import React from "react";

function Square({ value, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-20 h-20 bg-white border border-gray-400 text-2xl font-bold hover:bg-gray-200 transition"
    >
      {value}
    </button>
  );
}
export default Square;