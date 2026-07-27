"use client";

import { worlds } from "@/data/worlds";
import { lessons } from "@/data/lessons";
import { useHero } from "@/context/HeroContext";


export default function JourneyMap() {


  const { xp, completedLessons } = useHero();



  return (

    <section className="py-16 bg-gradient-to-b from-blue-50 to-purple-50">


      <div className="max-w-5xl mx-auto px-6">


        <h2 className="
          text-4xl
          font-bold
          text-center
          text-blue-700
          mb-12
        ">
          🗺️ رحلة البطل
        </h2>




        <div className="space-y-8">


          {worlds.map((world)=>{


            const unlocked = xp >= world.unlockXP;



            const worldLessons =
              lessons.filter(
                (lesson)=>
                  lesson.worldId === world.id
              );



            const completed =
              worldLessons.filter(
                (lesson)=>
                  completedLessons.includes(lesson.id)
              ).length;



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
                    ? "bg-white"
                    : "bg-gray-200 opacity-60"
                  }
                `}
              >



                <div className="flex items-center gap-5">


                  <div className="text-6xl">

                    {unlocked
                    ? world.icon
                    : "🔒"}

                  </div>



                  <div>


                    <h3 className="
                      text-3xl
                      font-bold
                      text-purple-700
                    ">
                      {world.name}
                    </h3>



                    <p className="mt-2 text-gray-600">
                      {world.description}
                    </p>



                  </div>



                </div>




                <div className="mt-6">

                  <p className="font-bold">
                    📚 التقدم:
                    {" "}
                    {completed}/{worldLessons.length}
                    {" "}
                    دروس
                  </p>



                  <div className="
                    mt-3
                    h-3
                    bg-gray-200
                    rounded-full
                    overflow-hidden
                  ">


                    <div

                      className="
                        h-full
                        bg-green-500
                      "

                      style={{
                        width:
                        `${worldLessons.length
                          ?
                          (completed /
                          worldLessons.length) * 100
                          :
                          0
                        }%`
                      }}

                    />

                  </div>



                </div>



              </div>


            );


          })}



        </div>


      </div>


    </section>

  );

}