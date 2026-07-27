import { lessons } from "@/data/lessons";
import Link from "next/link";

export default function Library() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700 mb-10">
          📚 مكتبتي
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="rounded-3xl shadow-lg p-6 border hover:shadow-xl transition"
            >
              <span className="text-sm text-green-600">
                {lesson.world}
              </span>

              <h3 className="text-2xl font-bold mt-2">
                {lesson.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {lesson.description}
              </p>

              <div className="flex justify-between items-center mt-6">
                <span>⭐ {lesson.xp} XP</span>
                <span>🏅 {lesson.badge}</span>
              </div>

              <Link
                href={`/lesson/${lesson.id}`}
                className="block mt-6 w-full bg-blue-600 text-white text-center py-3 rounded-xl hover:bg-blue-700 transition rounded-xl"
              >
                🚪 ادخل المغامرة
              </Link>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}