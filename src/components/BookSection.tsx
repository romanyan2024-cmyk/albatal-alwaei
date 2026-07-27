export default function BookSection() {
  const chapters = [
    {
      icon: "🚪",
      title: "بوابة البداية",
      text: "ابدأ رحلة اكتشاف نفسك وتعرف على هدفك"
    },
    {
      icon: "⭐",
      title: "اكتشف قوتك",
      text: "تعرف على مواهبك وقدراتك ونقاط تميزك"
    },
    {
      icon: "🦸",
      title: "اصنع تأثيرك",
      text: "تعلم كيف تكون شخصًا إيجابيًا ومؤثرًا"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-purple-50 to-blue-50">

      <h2 className="text-4xl font-bold text-center text-purple-700 mb-6">
        🗺️ رحلة البطل الواعي
      </h2>

      <p className="text-center text-gray-600 text-xl mb-12">
        كل فصل هو خطوة جديدة لاكتشاف نفسك وبناء شخصيتك
      </p>


      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        {chapters.map((chapter) => (

          <div
            key={chapter.title}
            className="bg-white rounded-3xl p-8 text-center shadow-xl hover:scale-105 transition cursor-pointer"
          >

            <div className="text-7xl mb-5">
              {chapter.icon}
            </div>

            <h3 className="text-2xl font-bold text-purple-700">
              {chapter.title}
            </h3>

            <p className="mt-4 text-gray-600 leading-7">
              {chapter.text}
            </p>

            <button className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full transition">
              ابدأ الرحلة
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}