import "./App.css";
import { useState } from "react";

function App() {
  const [secretNumber, setSecretNumber] = useState(
    Math.trunc(Math.random() * 20) + 1
  );

  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Start guessing...");
  const [score, setScore] = useState(20);
  const [highScore, setHighScore] = useState(0);
  const [number, setNumber] = useState("?");
  const [bgColor, setBgColor] = useState("#222");

  const checkNumber = () => {
    const val = Number(guess);

    if (!val) {
      setMessage("No Number!");
    } else if (val === secretNumber) {
      setMessage("Correct Number!");
      setNumber(secretNumber);

      // Change background to green
      setBgColor("#60b347");

      if (score > highScore) {
        setHighScore(score);
      }
    } else if (val > secretNumber) {
      if (score > 1) {
        setMessage("Too High!");
        setScore(score - 1);
      } else {
        setMessage("Game Over!");
        setScore(0);
      }
    } else {
      if (score > 1) {
        setMessage("Too Low!");
        setScore(score - 1);
      } else {
        setMessage("Game Over!");
        setScore(0);
      }
    }
  };

  const resetGame = () => {
    setSecretNumber(Math.trunc(Math.random() * 20) + 1);
    setGuess("");
    setMessage("Start guessing...");
    setScore(20);
    setNumber("?");

    // Change background back to dark
    setBgColor("#222");
  };

  return (
    <div
      style={{
        backgroundColor: bgColor,
        minHeight: "100vh",
      }}
    >
      <header>
        <h1>Guess My Number!</h1>

        <p className="between">(Between 1 and 20)</p>

        <button className="btn again" onClick={resetGame}>
          Again!
        </button>

        <div className="number">{number}</div>
      </header>

      <main>
        <section className="left">
          <input
            type="number"
            className="guess"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
          />

          <button className="btn check" onClick={checkNumber}>
            Check!
          </button>
        </section>

        <section className="right">
          <p className="message">{message}</p>

          <p className="label-score">
            💯 Score: <span>{score}</span>
          </p>

          <p className="label-highscore">
            🥇 Highscore: <span>{highScore}</span>
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;