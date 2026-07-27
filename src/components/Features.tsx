export default function Features() {
  const items = [
    {
      icon: "📚",
      title: "مكتبتي",
      desc: "تعلم من كتاب البطل الواعي والدروس التفاعلية"
    },
    {
      icon: "🎯",
      title: "تحدياتي",
      desc: "نفذ مهامًا عملية وابنِ شخصيتك كل يوم"
    },
    {
      icon: "🏆",
      title: "إنجازاتي",
      desc: "اجمع النقاط واحصل على شارات الأبطال"
    }
  ];

  return (
    <section className="py-16 bg-white">

      <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
        رحلتي لأصبح بطلًا واعيًا
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">

        {items.map((item) => (
          <div
            key={item.title}
            className="bg-gradient-to-br from-blue-50 to-yellow-50 rounded-3xl p-8 text-center shadow-lg hover:scale-105 transition"
          >

            <div className="text-6xl mb-5">
              {item.icon}
            </div>

            <h3 className="text-2xl font-bold text-gray-800">
              {item.title}
            </h3>

            <p className="mt-4 text-gray-600 leading-7">
              {item.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}