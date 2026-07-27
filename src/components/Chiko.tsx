"use client";

import Image from "next/image";

export default function Chiko() {
  return (
    <section className="py-16 bg-gradient-to-r from-yellow-50 to-blue-50">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">

        {/* صورة شيكوو */}
        <div className="bg-white rounded-full w-72 h-72 shadow-xl flex items-center justify-center overflow-hidden border-4 border-yellow-400">

          <Image
            src="/chiko.png"
            alt="شيكوو"
            width={250}
            height={250}
            className="object-cover"
            priority
          />

        </div>

        {/* الرسالة */}
        <div className="text-right">

          <h2 className="text-4xl font-bold text-blue-700 mb-5">
            🌟 أنا شيكوو... صديق رحلتك
          </h2>

          <p className="text-xl text-gray-700 leading-9">
            أهلاً يا بطل! سأرافقك في رحلة اكتشاف نفسك،
            وسأساعدك في تنفيذ التحديات، وتطوير مهاراتك،
            والوصول إلى أفضل نسخة منك.
          </p>

          <button className="mt-8 bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-full text-lg shadow-lg">
            🚀 ابدأ التحدي معي
          </button>

        </div>

      </div>
    </section>
  );
}