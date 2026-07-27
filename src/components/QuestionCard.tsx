"use client";

import { useState } from "react";
import { useHero } from "@/context/HeroContext";

interface QuestionCardProps {
  question: string;
  options: string[];
  answer: number;
}

export default function QuestionCard({
  question,
  options,
  answer,
}: QuestionCardProps) {
  const { addXP } = useHero();

  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(false);

  const chooseAnswer = (index: number) => {
    if (selected !== null) return;

    setSelected(index);

    if (index === answer) {
      setCorrect(true);
      addXP(10);
    }
  };

  return (
    <div className="bg-blue-50 rounded-3xl shadow-lg p-8">
      <h3 className="text-2xl font-bold text-blue-700 mb-6">
        🤔 سؤال شيكوو
      </h3>

      <p className="text-xl mb-6">{question}</p>

      <div className="grid gap-4">
        {options.map((option, index) => (
          <button
            key={option}
            onClick={() => chooseAnswer(index)}
            className={`
              rounded-2xl
              p-4
              text-lg
              shadow
              transition

              ${
                selected === null
                  ? "bg-white hover:bg-blue-100"
                  : index === answer
                  ? "bg-green-300"
                  : selected === index
                  ? "bg-red-300"
                  : "bg-white opacity-50"
              }
            `}
          >
            {option}
          </button>
        ))}
      </div>

      {selected !== null && (
        <div
          className={`mt-6 rounded-2xl p-5 text-center ${
            correct ? "bg-green-50" : "bg-red-50"
          }`}
        >
          <div className="text-4xl">
            {correct ? "🎉" : "💡"}
          </div>

          <p
            className={`text-xl font-bold mt-3 ${
              correct ? "text-green-700" : "text-red-700"
            }`}
          >
            {correct
              ? "أحسنت يا بطل! حصلت على +10 XP"
              : "إجابة غير صحيحة، حاول مرة أخرى."}
          </p>
        </div>
      )}
    </div>
  );
}