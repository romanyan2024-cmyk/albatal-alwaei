export default function ChallengeCard({
  challenge,
}: {
  challenge?: string;
}) {
  if (!challenge) return null;

  return (
    <section className="bg-yellow-50 border-2 border-yellow-300 rounded-3xl p-8 shadow-lg">

      <h2 className="text-2xl font-bold text-yellow-700 mb-4">
        🎯 تحدي اليوم
      </h2>

      <p className="text-xl leading-9 text-gray-700">
        {challenge}
      </p>

    </section>
  );
}