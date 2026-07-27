type LessonIntroProps = {
  title: string;
  world: string;
  xp: number;
  badge: string;
};

export default function LessonIntro({
  title,
  world,
  xp,
  badge,
}: LessonIntroProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <div className="text-center">

        <div className="text-6xl">
          🌍
        </div>

        <h3 className="mt-4 text-xl font-bold text-green-600">
          {world}
        </h3>

        <h1 className="mt-2 text-4xl font-bold text-blue-700">
          {title}
        </h1>

      </div>

      <div className="mt-8 rounded-2xl bg-blue-50 p-6">

        <h2 className="text-2xl font-bold">
          🧒 شيكو
        </h2>

        <p className="mt-4 text-lg leading-8 text-gray-700">
          أهلاً بك يا بطل...
          <br />
          كل مغامرة جديدة تقربك خطوة من أن تصبح بطلاً واعيًا.
          <br />
          هل أنت مستعد للانطلاق؟
        </p>

      </div>

      <div className="mt-8 grid grid-cols-2 gap-6">

        <div className="rounded-2xl bg-yellow-50 p-6 text-center">

          <div className="text-4xl">
            ⭐
          </div>

          <p className="mt-2 text-2xl font-bold">
            +{xp} XP
          </p>

        </div>

        <div className="rounded-2xl bg-green-50 p-6 text-center">

          <div className="text-4xl">
            🏅
          </div>

          <p className="mt-2 text-xl font-bold">
            {badge}
          </p>

        </div>

      </div>

      <button
        className="mt-10 w-full rounded-2xl bg-blue-600 py-4 text-2xl font-bold text-white transition hover:bg-blue-700"
      >
        🚀 ابدأ المغامرة
      </button>

    </div>
  );
}