export default function Hero() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-100 via-yellow-50 to-green-100 flex items-center justify-center p-6">
      <section className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* النص */}
        <div className="text-right space-y-6">

          <h1 className="text-5xl md:text-6xl font-bold text-blue-700">
            🦸‍♂️ البطل الواعي
          </h1>

          <p className="text-2xl text-gray-700 leading-relaxed">
            رحلة اكتشاف وبناء شخصية الطفل
          </p>

          <p className="text-lg text-gray-600 leading-8">
            رحلة ممتعة تساعد الطفل على اكتشاف نفسه،
            تطوير مهاراته، وبناء شخصية قوية وواعية.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-xl shadow-lg transition">
            🚀 ابدأ الرحلة
          </button>

        </div>


        {/* صورة البطل */}
        <div className="flex justify-center">

          <div className="w-80 h-80 bg-white rounded-full shadow-2xl flex items-center justify-center">

            <div className="text-center">
              <div className="text-8xl">
                🧒
              </div>

              <p className="text-blue-600 font-bold text-xl mt-4">
                أنا بطل واعي
              </p>

            </div>

          </div>

        </div>

      </section>
    </main>
  );
}