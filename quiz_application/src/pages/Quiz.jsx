import { useEffect, useState } from "react";
import "./../css/Quiz.css"; // Import CSS

export default function Quiz() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60); // 1 min timer
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/quiz")
      .then((res) => res.json())
      .then((data) => {
        setQuizzes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching quiz:", err);
        setLoading(false);
      });
  }, []);

  // Timer countdown
  useEffect(() => {
    if (currentQuiz && !quizFinished && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setQuizFinished(true);
    }
  }, [currentQuiz, quizFinished, timeLeft]);

  const startQuiz = (quiz) => {
    setCurrentQuiz(quiz);
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizFinished(false);
    setTimeLeft(60); // reset timer
  };

  const selectAnswer = (opt) => {
    setSelectedAnswer(opt);
    if (opt.isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuiz && currentQuestionIndex < currentQuiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      setQuizFinished(true);
    }
  };

  if (loading) return <h2 className="loading">Loading Quiz...</h2>;

  if (!currentQuiz) {
    return (
      <div className="quiz-container">
        <h2 className="title">Available Quizzes 🎉</h2>
        <div className="quiz-list">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="quiz-card">
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>
              <button className="start-btn" onClick={() => startQuiz(quiz)}>
                Start Quiz
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (quizFinished) {
    return (
      <div className="result-container">
        <h2>Quiz Finished 🎉</h2>
        <p>
          Your Score: <b>{score}</b> / {currentQuiz.questions.length}
        </p>
        <button className="restart-btn" onClick={() => setCurrentQuiz(null)}>
          Back to Quizzes
        </button>
      </div>
    );
  }

  const question = currentQuiz.questions[currentQuestionIndex];

  return (
    <div className="quiz-container">
      <h2 className="title">{currentQuiz.title}</h2>
      <div className="timer">⏳ Time Left: {timeLeft}s</div>
      <div className="question-card">
        <h3>
          {currentQuestionIndex + 1}. {question.question}
        </h3>
        <ul className="options">
          {question.options.map((opt) => (
            <li key={opt.id}>
              <button
                className={`option-btn ${
                  selectedAnswer?.id === opt.id
                    ? opt.isCorrect
                      ? "correct"
                      : "wrong"
                    : ""
                }`}
                onClick={() => selectAnswer(opt)}
                disabled={!!selectedAnswer}
              >
                {opt.text}
              </button>
            </li>
          ))}
        </ul>
        <button className="next-btn" onClick={nextQuestion}>
          {currentQuestionIndex < currentQuiz.questions.length - 1
            ? "Next ➡️"
            : "Finish 🎉"}
        </button>
      </div>
    </div>
  );
}
