"use client";

import { useState } from "react";
import { useHero } from "@/context/HeroContext";

export default function LessonCard() {

  const { addXP } = useHero();
  const [selected, setSelected] = useState("");
  const [completed, setCompleted] = useState(false);


 const chooseAnswer = (answer: string) => {

    setSelected(answer);
    setCompleted(true);

    addXP(10);

};


  return (
    <section className="py-20 bg-gradient-to-b from-yellow-50 to-purple-50">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8">


        <div className="text-center">

          <div className="text-6xl">
            📖
          </div>

          <h2 className="text-4xl font-bold text-purple-700 mt-5">
            الفصل الأول: من أنا؟
          </h2>

        </div>


        <div className="mt-10 bg-blue-50 rounded-2xl p-6">

          <h3 className="text-2xl font-bold text-blue-700">
            🧒 قصة آدم
          </h3>

          <p className="text-lg text-gray-700 leading-9 mt-4">
            كان آدم يبحث عن معنى وجوده،
            حتى اكتشف أن لكل إنسان قيمة خاصة،
            وأن بداخله مواهب وقدرات مميزة.
          </p>

        </div>


        <div className="mt-8 bg-yellow-50 rounded-2xl p-6">

          <h3 className="text-2xl font-bold text-yellow-700">
            ❓ سؤال شيكوو
          </h3>

          <p className="text-lg mt-3">
            ما أكثر شيء تحبه في نفسك؟
          </p>


          <div className="grid gap-4 mt-5">


            {[
              "🧠 طريقة تفكيري",
              "🎨 موهبتي",
              "🤝 مساعدتي للآخرين"
            ].map((answer)=> (

              <button
                key={answer}
                onClick={()=>chooseAnswer(answer)}
                className="p-4 rounded-xl bg-white shadow hover:bg-blue-50"
              >
                {answer}
              </button>

            ))}


          </div>

        </div>


        {completed && (

          <div className="mt-8 bg-green-50 rounded-2xl p-6 text-center">

            <div className="text-5xl">
              🧒🤖
            </div>

            <h3 className="text-2xl font-bold text-green-700 mt-3">
              أحسنت يا بطل!
            </h3>

            <p className="text-lg mt-3">
              اختيارك: {selected}
            </p>

            <p className="text-xl font-bold text-purple-700 mt-4">
              ⭐ حصلت على +10 XP
            </p>


            <p className="mt-4 text-gray-700">
              "تذكر دائمًا... بداخلك شيء مميز يجعلك فريدًا 🌟"
            </p>

          </div>

        )}


      </div>

    </section>
  );
}