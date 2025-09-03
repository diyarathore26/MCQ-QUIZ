import React, { useState, useEffect } from "react";
import questions from "../questions";
import "./McqQuiz.css";

function McqQuiz() {
  const [current, setCurrent] = useState(0);

  const [answers, setAnswers] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("quizAnswers"));
    return saved || Array(questions.length).fill(null);
  });

  const [score, setScore] = useState(() => {
    return Number(localStorage.getItem("quizScore")) || 0;
  });

  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    localStorage.setItem("quizScore", score);
    localStorage.setItem("quizAnswers", JSON.stringify(answers));
  }, [score, answers]);

  const handleAnswer = (option) => {
    if (answers[current]) return;
    const newAnswers = [...answers];
    newAnswers[current] = option;
    setAnswers(newAnswers);

    if (option === questions[current].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
    setAnswers(Array(questions.length).fill(null));
    localStorage.removeItem("quizScore");
    localStorage.removeItem("quizAnswers");
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        {showResult ? (
          <div className="result-screen">
            <h2>Quiz Completed</h2>
            <p>
              Your Score: <span>{score}</span> / {questions.length}
            </p>
            <button onClick={restartQuiz} className="restart-btn">
              Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            <div className="progress-bar">
              <div className="progress" style={{ width: `${progress}%` }}></div>
            </div>

            <div className="quiz-header">
              <p>
                Question {current + 1} of {questions.length}
              </p>
            </div>

            <h2 className="question">{questions[current].question}</h2>

            <div className="options">
              {questions[current].options.map((option, idx) => {
                let btnClass = "option-btn";
                if (answers[current]) {
                  if (option === questions[current].answer) {
                    btnClass = "option-btn correct";
                  } else if (option === answers[current]) {
                    btnClass = "option-btn wrong";
                  } else {
                    btnClass = "option-btn disabled";
                  }
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option)}
                    className={btnClass}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="pagination">
              <button
                onClick={handlePrev}
                disabled={current === 0}
                className="page-btn"
              >
                ⬅ Prev
              </button>
              <button onClick={handleNext} className="page-btn">
                {current + 1 === questions.length ? "Finish" : "Next ➡"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default McqQuiz;
