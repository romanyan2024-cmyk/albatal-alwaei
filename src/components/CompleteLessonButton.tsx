"use client";

import { useHero } from "@/context/HeroContext";

export default function CompleteLessonButton({
  lessonId,
}: {
  lessonId: number;
}) {

  const { completeLesson } = useHero();

  return (
    <button
      onClick={() => completeLesson(lessonId)}
      className="
        w-full
        rounded-2xl
        bg-green-600
        py-5
        text-2xl
        font-bold
        text-white
        hover:bg-green-700
        transition
      "
    >
      ✅ أنهيت الدرس +20 XP
    </button>
  );
}