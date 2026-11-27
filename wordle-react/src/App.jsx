
import { useState, useEffect } from "react";
import { getRandomWord } from "./words";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import Modal from "./components/Modal";

function App() {
  const [solutionWord, setSolutionWord] = useState(getRandomWord());
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [keyStatuses, setKeyStatuses] = useState({});

  function submitGuess() {
    if (currentGuess.length !== 5 || gameStatus !== "IN_PROGRESS") {
      return;
    }

    const guess = currentGuess;
    const statuses = Array(5).fill("absent");
    const remainingLetters = solutionWord.split("");

    // First, find letters in the correct position.
    for (let i = 0; i < 5; i++) {
      if (guess[i] === solutionWord[i]) {
        statuses[i] = "correct";
        remainingLetters[i] = null;
      }
    }

    // Next, find letters in the wrong position.
    for (let i = 0; i < 5; i++) {
      if (statuses[i] === "correct") continue;

      const foundIndex = remainingLetters.indexOf(guess[i]);

      if (foundIndex !== -1) {
        statuses[i] = "present";
        remainingLetters[foundIndex] = null;
      }
    }

    const newGuess = { word: guess, statuses };
    const updatedGuesses = [...pastGuesses, newGuess];

    setPastGuesses(updatedGuesses);
    setCurrentGuess("");

    // Update the virtual keyboard colors.
    const updatedKeys = { ...keyStatuses };
    const priority = { absent: 1, present: 2, correct: 3 };

    for (let i = 0; i < 5; i++) {
      const letter = guess[i];
      const newStatus = statuses[i];
      const oldStatus = updatedKeys[letter];

      if (!oldStatus || priority[newStatus] > priority[oldStatus]) {
        updatedKeys[letter] = newStatus;
      }
    }

    setKeyStatuses(updatedKeys);

    if (guess === solutionWord) {
      setGameStatus("WON");
    } else if (updatedGuesses.length === 6) {
      setGameStatus("LOST");
    }
  }

  function handleKeyPress(key) {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "ENTER") {
      submitGuess();
    } else if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
    } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key);
    }
  }

  useEffect(() => {
    function handlePhysicalKey(event) {
      if (event.key === "Enter") {
        handleKeyPress("ENTER");
      } else if (event.key === "Backspace") {
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handlePhysicalKey);

    return () => {
      window.removeEventListener("keydown", handlePhysicalKey);
    };
  }, [currentGuess, gameStatus, pastGuesses, solutionWord, keyStatuses]);

  function restartGame() {
    setSolutionWord(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setKeyStatuses({});
  }

  return (
    <div className="app">
      <h1>WORDLE</h1>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
      />

      <Keyboard
        onKeyPress={handleKeyPress}
        keyStatuses={keyStatuses}
      />

      <Modal
        status={gameStatus}
        solution={solutionWord}
        onRestart={restartGame}
      />
    </div>
  );
}

export default App;
