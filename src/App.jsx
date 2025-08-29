import React, { useState } from "react";
import Square from "./Square";

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleClick = (index) => {
    if (squares[index] || winner) return;

    const nextSquares = squares.slice();
    nextSquares[index] = isXNext ? "X" : "O";
    setSquares(nextSquares);
    
    const gameWinner = calculateWinner(nextSquares);
    
    if (gameWinner) {
      setWinner(gameWinner);
      setShowModal(true);
    } else if (nextSquares.every(square => square !== null)) {
      setWinner('draw');
      setShowModal(true);
    } else {
      setIsXNext(!isXNext);
    }
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setShowModal(false);
  };

  const status = winner
    ? winner === 'draw' 
      ? 'Game is a draw!' 
      : `Winner: ${winner}`
    : `Next Player: ${isXNext ? "X" : "O"}`;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Tic Tac Toe</h1>
        <div className="grid grid-cols-3 gap-2 w-60 mx-auto">
          {squares.map((value, index) => (
            <Square key={index} value={value} onClick={() => handleClick(index)} />
          ))}
        </div>
        <p className="mt-4 text-lg font-semibold">{status}</p>

        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-50">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h2 className="text-2xl font-bold mb-4">
                {winner === 'draw' ? "Game is a draw!" : `Player ${winner} wins!`}
              </h2>
              <button
                onClick={resetGame}
                className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-orange-700"
              >
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default App;