import React from "react";

export default function Results({ questions, answers, onRestart }) {
  const score = questions.filter(
    (q, i) => q.answer === answers[i]
  ).length;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Results</h2>
      <p className="mb-4">You scored {score} / {questions.length}</p>
      <ul className="space-y-2">
        {questions.map((q, i) => (
          <li key={q.id} className="border p-2 rounded-lg">
            <p>{q.question}</p>
            <p>✅ Correct: <b>{q.answer}</b></p>
            <p>
              📝 Your Answer:{" "}
              <span className={answers[i] === q.answer ? "text-green-600" : "text-red-600"}>
                {answers[i] || "Not answered"}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <button
        onClick={onRestart}
        className="mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded-lg"
      >
        Restart Quiz
      </button>
    </div>
  );
}
