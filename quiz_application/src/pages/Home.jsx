import { useState } from "react";
import Quiz from "./Quiz";
export default function Home() {
  const [start, setStart] = useState(false);

  const handleStart = () => {
    setStart(true);
  };

  return (
    <div className="app">
      {!start ? (
        <div className="home-container">
          <h1> Welcome to the Quiz Application</h1>
          <p>this application is build on the vite-js and express</p>
          <button className="start-btn" onClick={handleStart}>Start Quiz</button>
        </div>
      ) : (
        <Quiz />
      )}
    </div>
  );
}


