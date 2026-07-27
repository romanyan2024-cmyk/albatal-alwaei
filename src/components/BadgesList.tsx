"use client";

import { badges } from "@/data/badges";
import { useHero } from "@/context/HeroContext";


export default function BadgesList() {

  const { xp } = useHero();


  return (

    <section className="py-16 bg-gradient-to-b from-yellow-50 to-orange-50">


      <div className="max-w-5xl mx-auto px-6">


        <h2 className="
          text-4xl
          font-bold
          text-center
          text-yellow-700
          mb-10
        ">
          🏅 إنجازات شيكو
        </h2>



        <div className="grid md:grid-cols-3 gap-6">



          {badges.map((badge)=>{


            const unlocked = xp >= badge.requiredXP;



            return (

              <div
                key={badge.id}
                className={`
                  rounded-3xl
                  p-6
                  text-center
                  shadow-xl
                  transition
                  ${
                    unlocked
                    ?
                    "bg-white scale-105"
                    :
                    "bg-gray-200 opacity-60"
                  }
                `}
              >


                <div className="text-6xl mb-4">

                  {
                    unlocked
                    ?
                    "🏅"
                    :
                    "🔒"
                  }

                </div>



                <h3 className="
                  text-2xl
                  font-bold
                  text-purple-700
                ">
                  {badge.title}
                </h3>



                <p className="mt-3 text-gray-700">

                  {
                    unlocked
                    ?
                    badge.description
                    :
                    `تحتاج ⭐ ${badge.requiredXP} XP`
                  }

                </p>



                {
                  unlocked &&
                  <div className="
                    mt-4
                    bg-green-100
                    rounded-xl
                    py-2
                    font-bold
                    text-green-700
                  ">
                    ✅ تم الحصول عليها
                  </div>
                }



              </div>

            );


          })}



        </div>


      </div>


    </section>

  );

}