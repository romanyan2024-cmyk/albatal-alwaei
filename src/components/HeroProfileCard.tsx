"use client";

import { useHero } from "@/context/HeroContext";


export default function HeroProfileCard() {


  const {
    xp,
    level,
    completedLessons
  } = useHero();



  let title = "🌱 بداية الرحلة";


  if (level >= 2) {
    title = "⭐ مستكشف الذات";
  }


  if (level >= 3) {
    title = "🏆 البطل الواعي";
  }


  if (level >= 4) {
    title = "👑 القائد المؤثر";
  }



  const progress = xp % 100;



  return (

    <section className="py-10 bg-gradient-to-b from-blue-50 to-white">


      <div className="
        max-w-xl
        mx-auto
        rounded-3xl
        shadow-xl
        p-8
        text-center
        bg-white
      ">


        <div className="text-7xl">
          🧒
        </div>



        <h2 className="
          mt-4
          text-3xl
          font-bold
          text-blue-700
        ">
          شيكو
        </h2>



        <p className="
          mt-2
          text-xl
          font-bold
          text-yellow-600
        ">
          {title}
        </p>




        <div className="mt-8 space-y-4 text-xl">


          <p>
            ⭐ الخبرة: {xp} XP
          </p>



          <p>
            🚀 المستوى: {level}
          </p>



          <p>
            📚 الدروس المكتملة: {completedLessons.length}
          </p>



        </div>





        <div className="mt-8">


          <div className="
            h-4
            bg-gray-200
            rounded-full
            overflow-hidden
          ">


            <div
              className="
                h-full
                bg-green-500
                transition-all
              "
              style={{
                width: `${progress}%`
              }}
            />


          </div>



          <p className="mt-2 text-gray-600">
            باقي {100 - progress} XP للمستوى القادم 🚀
          </p>


        </div>



      </div>


    </section>

  );

}