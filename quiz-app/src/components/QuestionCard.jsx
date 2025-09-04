import React from "react";

export default function QuestionCard({
  question,
  current,
  total,
  answer,
  onAnswer,
  onNext
}) {
  if (!question) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">
        Question {current + 1} of {total}
      </h2>
      <p className="mb-4">{question.question}</p>
      <div className="space-y-2">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onAnswer(opt)}
            className={`w-full py-2 px-4 border rounded-lg ${
              answer === opt ? "bg-blue-500 text-white" : "bg-gray-100"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      <button
        onClick={onNext}
        disabled={!answer}
        className="mt-4 w-full bg-green-500 text-white py-2 px-4 rounded-lg disabled:opacity-50"
      >
        {current === total - 1 ? "Finish" : "Next"}
      </button>
    </div>
  );
}
