"use client";

import { useHero } from "@/context/HeroContext";


export default function HeroProfile() {

  const { xp, level } = useHero();


  const badge =
    xp < 50
      ? "🌱 بداية الرحلة"
      : xp < 100
      ? "🏅 مكتشف الذات"
      : "👑 البطل الواعي";


  return (

    <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">


      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8 text-center">


        <div className="text-7xl">
          🧒🤖
        </div>


        <h2 className="text-3xl font-bold text-blue-700 mt-4">
          ملف البطل
        </h2>


        <p className="text-xl mt-6">
          المستوى الحالي
        </p>


        <p className="text-4xl font-bold text-purple-700 mt-3">
          {level}
        </p>


        <div className="mt-8">


          <div className="flex justify-between text-gray-600">

            <span>
              ⭐ XP
            </span>

            <span>
              {xp} / 100
            </span>

          </div>


          <div className="h-5 bg-gray-200 rounded-full mt-3">


            <div

              className="h-5 bg-green-500 rounded-full transition-all"

              style={{
                width:`${xp}%`
              }}

            />


          </div>


        </div>



        <div className="mt-8 bg-yellow-50 rounded-2xl p-5">


          <p className="text-xl">
            🏅 الشارة الحالية
          </p>


          <p className="text-2xl font-bold text-yellow-600 mt-2">
            {badge}
          </p>


        </div>


      </div>


    </section>

  );
}