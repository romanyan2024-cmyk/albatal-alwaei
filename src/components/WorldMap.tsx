"use client";

import { worlds } from "@/data/worlds";
import { useHero } from "@/context/HeroContext";


export default function WorldMap() {


  const { xp } = useHero();


  return (

    <section className="py-16 bg-gradient-to-b from-blue-50 to-purple-50">


      <div className="max-w-5xl mx-auto px-6">


        <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
          🗺️ خريطة رحلة البطل
        </h2>



        <div className="grid md:grid-cols-2 gap-8">


          {worlds.map((world)=>{


            const unlocked = xp >= world.unlockXP;



            return (

              <div

                key={world.id}

                className={`
                  rounded-3xl
                  p-8
                  shadow-xl
                  transition
                  ${
                    unlocked
                    ?
                    "bg-white hover:scale-105"
                    :
                    "bg-gray-200 opacity-60"
                  }
                `}

              >


                <div className="text-center">


                  <div className="text-7xl">

                    {unlocked
                    ? world.icon
                    : "🔒"}

                  </div>



                  <h3 className="text-3xl font-bold mt-5 text-blue-700">

                    {world.name}

                  </h3>



                  <p className="mt-4 text-gray-700 text-lg leading-8">

                    {unlocked
                    ?
                    world.description
                    :
                    `تحتاج ${world.unlockXP} XP لفتح هذا العالم`
                    }

                  </p>



                  {unlocked && (

                    <div className="mt-5 text-green-600 font-bold">

                      ✅ العالم مفتوح

                    </div>

                  )}



                </div>


              </div>

            );


          })}


        </div>


      </div>


    </section>

  );

}