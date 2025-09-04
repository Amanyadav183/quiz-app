import React, { useState, useEffect } from "react";
import QuestionCard from "./components/QuestionCard";
import Results from "./components/Results";

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    fetch("/questions.json")
      .then((res) => res.json())
      .then((data) => setQuestions(data));
  }, []);

  const handleAnswer = (option) => {
    const updatedAnswers = [...answers];
    updatedAnswers[current] = option;
    setAnswers(updatedAnswers);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setAnswers([]);
    setCurrent(0);
    setShowResults(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg">
        {!showResults ? (
          <QuestionCard
            question={questions[current]}
            current={current}
            total={questions.length}
            answer={answers[current]}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        ) : (
          <Results
            questions={questions}
            answers={answers}
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  );
}
