import React, { useRef, useState } from "react";
import circle_icon from "../../assets/circle.png";
import cross_icon from "../../assets/cross.png";

let board = Array(9).fill(null);

const TicTacToe = () => {
  const titleRef = useRef(null);
  let [count, setCount] = useState(0);
  let [lock, setLock] = useState(false);

  const toggle = (e, num) => {
    console.log(lock);

    e.preventDefault();
    if (lock || count > 8) return 0;

    if (count % 2 === 0) {
      e.target.innerHTML = `<div class="flex justify-center items-center h-full"><img src='${cross_icon}' class="w-16 h-16"/></div>`;
      board[num] = "X";
    } else {
      e.target.innerHTML = `<div class="flex justify-center items-center h-full"><img src='${circle_icon}' class="w-16 h-16"/></div>`;
      board[num] = "O";
    }
    setCount(++count);
    checkWin();
  };

  const checkWin = () => {
    if (
      (board[0] == board[1] && board[1] == board[2] && board[2] !== null) ||
      (board[3] == board[4] && board[4] == board[5] && board[5] !== null) ||
      (board[6] == board[7] && board[7] == board[8] && board[8] !== null) ||
      (board[0] == board[3] && board[3] == board[6] && board[6] !== null) ||
      (board[1] == board[4] && board[4] == board[7] && board[7] !== null) ||
      (board[2] == board[5] && board[5] == board[8] && board[8] !== null) ||
      (board[0] == board[4] && board[8] == board[4] && board[8] !== null) ||
      (board[2] == board[4] && board[4] == board[6] && board[6] !== null)
    ) {
      won(board);
    }
  };

  const won = (winner) => {
    console.log(winner);
    console.log("won", count);
    setLock(true);
    if (count % 2 === 1) {
      titleRef.current.innerHTML = `Congratulations!  <span class="text-yellow-500">X</span> won the game`;
    } else {
      titleRef.current.innerHTML = `Congratulations!  <span class="text-[#26ffcb]">O</span> won the game`;
    }
  };

  const reset = () => {
    setCount(0);
    setLock(false);
    board.fill(null);
    const boxes = document.querySelectorAll(".grid div");
    boxes.forEach((box) => {
      box.innerHTML = "";
    });

    titleRef.current.innerHTML = "Tic Tac Toe Game";
  };
  return (
    <div className="flex flex-col justify-center items-center text-white">
      <h1 className="font-bold text-4xl mt-10" ref={titleRef}>
        Tic Tac Toe Game
      </h1>
      <div className="grid grid-cols-3 space-x-2 space-y-2 mt-10">
        <div
          className="bg-[#1f3540] h-28 w-28 rounded-md"
          onClick={(e) => toggle(e, 0)}
        ></div>
        <div
          className="bg-[#1f3540] h-28 w-28 rounded-md"
          onClick={(e) => toggle(e, 1)}
        ></div>
        <div
          className="bg-[#1f3540] h-28 w-28 rounded-md"
          onClick={(e) => toggle(e, 2)}
        ></div>
        <div
          className="bg-[#1f3540] h-28 w-28 rounded-md"
          onClick={(e) => toggle(e, 3)}
        ></div>
        <div
          className="bg-[#1f3540] h-28 w-28 rounded-md"
          onClick={(e) => toggle(e, 4)}
        ></div>
        <div
          className="bg-[#1f3540] h-28 w-28 rounded-md"
          onClick={(e) => toggle(e, 5)}
        ></div>
        <div
          className="bg-[#1f3540] h-28 w-28 rounded-md"
          onClick={(e) => toggle(e, 6)}
        ></div>
        <div
          className="bg-[#1f3540] h-28 w-28 rounded-md"
          onClick={(e) => toggle(e, 7)}
        ></div>
        <div
          className="bg-[#1f3540] h-28 w-28 rounded-md"
          onClick={(e) => toggle(e, 8)}
        ></div>
      </div>
      <button
        className="border border-white rounded-full bg-[#1f3540] px-6 py-3 mt-10 text-[#26ffcb] cursor-pointer font-semibold text-lg"
        onClick={reset}
      >
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;
