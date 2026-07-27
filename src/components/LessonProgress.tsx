export default function LessonProgress({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const percent = Math.round((current / total) * 100);

  return (
    <section className="bg-white rounded-3xl shadow-lg p-6">

      <div className="flex justify-between mb-3 text-lg font-bold">

        <span>
          الدرس {current} من {total}
        </span>

        <span>
          {percent}%
        </span>

      </div>

      <div className="w-full h-5 bg-gray-200 rounded-full overflow-hidden">

        <div
          className="h-full bg-green-500 transition-all duration-700"
          style={{ width: `${percent}%` }}
        />

      </div>

    </section>
  );
}