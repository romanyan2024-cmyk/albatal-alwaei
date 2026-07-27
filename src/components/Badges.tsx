"use client";

import { useHero } from "@/context/HeroContext";


export default function Badges() {

  const { xp } = useHero();


  const badges = [

    {
      icon:"🔍",
      title:"مكتشف الذات",
      unlocked: xp >= 30
    },

    {
      icon:"🌱",
      title:"باني الشخصية",
      unlocked: xp >= 60
    },

    {
      icon:"⭐",
      title:"البطل الواعي",
      unlocked: xp >= 100
    }

  ];


  return (

    <section className="py-16 bg-yellow-50">


      <div className="max-w-4xl mx-auto">


        <h2 className="text-4xl font-bold text-center text-yellow-700 mb-10">
          🏅 شارات البطل
        </h2>


        <div className="grid md:grid-cols-3 gap-6">


          {badges.map((badge)=> (

            <div

              key={badge.title}

              className={`rounded-3xl p-6 text-center shadow-lg ${
                badge.unlocked
                ? "bg-white"
                : "bg-gray-100 opacity-50"
              }`}

            >

              <div className="text-6xl">
                {badge.icon}
              </div>


              <h3 className="text-xl font-bold mt-4">
                {badge.title}
              </h3>


              <p className="mt-3">

                {badge.unlocked
                ? "✅ تم الحصول عليها"
                : "🔒 لم تُفتح بعد"}

              </p>


            </div>

          ))}


        </div>


      </div>


    </section>

  );
}