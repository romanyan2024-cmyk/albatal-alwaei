export default function RewardPopup({
  xp,
  badge,
}: {
  xp: number;
  badge: string;
}) {
  return (
    <section className="bg-green-50 border-2 border-green-400 rounded-3xl p-8 shadow-xl text-center">

      <div className="text-6xl">
        🎉
      </div>

      <h2 className="text-3xl font-bold text-green-700 mt-4">
        أحسنت يا بطل!
      </h2>

      <p className="mt-5 text-xl">
        ⭐ حصلت على {xp} نقطة
      </p>

      <p className="mt-2 text-xl">
        🏅 الشارة الجديدة:
      </p>

      <div className="text-2xl font-bold text-yellow-600 mt-2">
        {badge}
      </div>

    </section>
  );
}