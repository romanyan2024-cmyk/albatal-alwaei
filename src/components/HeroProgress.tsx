export default function HeroProgress() {

  return (
    <section className="py-16 bg-gradient-to-r from-green-50 to-blue-50">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 text-center">

        <div className="text-7xl mb-5">
          🧒🤖
        </div>

        <h2 className="text-3xl font-bold text-blue-700">
          شيكوو يقول:
        </h2>

        <p className="text-xl text-gray-700 mt-4">
          أنا فخور بك يا بطل! استمر في اكتشاف نفسك وتطوير قدراتك.
        </p>


        <div className="mt-8">

          <h3 className="text-2xl font-bold text-green-700">
            المستوى الحالي
          </h3>

          <p className="text-4xl mt-3">
            🌱 الباني
          </p>

        </div>


        <div className="mt-8">

          <div className="flex justify-between text-gray-600 mb-2">
            <span>XP</span>
            <span>70 / 100</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-5">

            <div
              className="bg-green-500 h-5 rounded-full"
              style={{ width: "70%" }}
            >
            </div>

          </div>

        </div>


        <div className="mt-8 bg-yellow-50 rounded-2xl p-5">

          <p className="text-xl">
            🏅 الشارة الحالية:
          </p>

          <p className="text-2xl font-bold text-yellow-600 mt-2">
            مكتشف الذات
          </p>

        </div>


      </div>

    </section>
  );
}