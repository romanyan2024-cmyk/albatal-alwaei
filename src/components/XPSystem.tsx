"use client";

import { useState } from "react";

export default function XPSystem() {

  const [xp, setXp] = useState(70);

  const addXP = () => {
    setXp(xp + 10);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-yellow-50 to-green-50">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8 text-center">

        <div className="text-6xl">
          ⭐
        </div>

        <h2 className="text-3xl font-bold text-blue-700 mt-4">
          نقاط البطل
        </h2>

        <p className="text-2xl mt-4">
          XP: {xp} / 100
        </p>


        <div className="w-full bg-gray-200 rounded-full h-5 mt-6">

          <div
            className="bg-green-500 h-5 rounded-full transition-all"
            style={{ width: `${xp}%` }}
          />

        </div>


        <button
          onClick={addXP}
          className="mt-8 bg-blue-600 text-white px-8 py-4 rounded-full text-lg"
        >
          🎯 أكمل تحدي واحصل على 10 نقاط
        </button>


      </div>

    </section>
  );
}