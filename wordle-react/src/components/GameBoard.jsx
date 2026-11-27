
import Row from "./Row";

function GameBoard({ pastGuesses = [], currentGuess = "" }) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }).map((_, index) => {
        const previousGuess = pastGuesses[index];

        const letters = previousGuess
          ? previousGuess.word.split("")
          : index === pastGuesses.length
          ? currentGuess.split("")
          : [];

        const statuses = previousGuess
          ? previousGuess.statuses
          : [];

        return (
          <Row
            key={index}
            letters={letters}
            statuses={statuses}
          />
        );
      })}
    </div>
  );
}

export default GameBoard;
