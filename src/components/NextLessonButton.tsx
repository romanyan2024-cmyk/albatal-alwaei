"use client";

import Link from "next/link";

export default function NextLessonButton({
  currentId,
}: {
  currentId: number;
}) {
  return (
    <div className="text-center mt-10">

      <Link
        href={`/lesson/${currentId + 1}`}
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-xl shadow-lg"
      >
        ➜ الدرس التالي
      </Link>

    </div>
  );
}