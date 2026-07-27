"use client";

import { useHero } from "@/context/HeroContext";

export default function HeroStatus() {

  const { xp } = useHero();


  const level = Math.floor(xp / 100) + 1;

  const currentXP = xp % 100;

  const titles = [
    "🌱 مستكشف صغير",
    "⭐ بطل يتعلم",
    "🚀 بطل متطور",
    "🏆 بطل واعي",
  ];


  const title =
    titles[Math.min(level - 1, titles.length - 1)];


  return (

    <div className="
      bg-white
      rounded-3xl
      shadow-lg
      p-6
      max-w-md
      mx-auto
    ">


      <div className="text-center">

        <div className="text-5xl">
          🧒
        </div>


        <h2 className="text-2xl font-bold mt-3 text-blue-700">
          شيكو
        </h2>


        <p className="text-lg mt-2">
          ⭐ {xp} XP
        </p>


        <p className="text-xl font-bold mt-3 text-purple-600">
          {title}
        </p>


      </div>



      <div className="mt-6">

        <div className="flex justify-between mb-2">

          <span>
            المستوى {level}
          </span>

          <span>
            {currentXP}/100
          </span>

        </div>


        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">

          <div
            className="
              h-full
              bg-yellow-400
              rounded-full
              transition-all
            "
            style={{
              width:`${currentXP}%`
            }}
          />

        </div>


      </div>


    </div>

  );

}