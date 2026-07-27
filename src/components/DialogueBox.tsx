"use client";

interface DialogueBoxProps {
  speaker: string;
  message: string;
}

export default function DialogueBox({
  speaker,
  message,
}: DialogueBoxProps) {
  return (
    <div className="bg-yellow-50 rounded-3xl shadow-lg p-6 flex gap-5 items-start">

      <div className="text-5xl">
        🧒
      </div>

      <div>

        <h3 className="text-2xl font-bold text-orange-600 mb-3">
          {speaker}
        </h3>

        <p className="text-xl leading-10 text-gray-700">
          {message}
        </p>

      </div>

    </div>
  );
}