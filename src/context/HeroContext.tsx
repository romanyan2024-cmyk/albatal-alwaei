"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";


type HeroContextType = {
  xp: number;
  level: number;
  completedLessons: number[];
  addXP: (points: number) => void;
  completeLesson: (lessonId: number) => void;
};


const HeroContext = createContext<HeroContextType | null>(null);



export function HeroProvider({
  children,
}: {
  children: React.ReactNode;
}) {


  const [xp, setXP] = useState(0);
  const level = Math.floor(xp / 100) + 1;

  const [completedLessons, setCompletedLessons] =
    useState<number[]>([]);



  useEffect(() => {

    const savedXP = localStorage.getItem("heroXP");

    const savedLessons =
      localStorage.getItem("completedLessons");


    if (savedXP) {
      setXP(Number(savedXP));
    }


    if (savedLessons) {
      setCompletedLessons(
        JSON.parse(savedLessons)
      );
    }


  }, []);





  function addXP(points: number) {

    setXP((oldXP) => {

      const newXP = oldXP + points;


      localStorage.setItem(
        "heroXP",
        String(newXP)
      );


      return newXP;

    });

  }






  function completeLesson(lessonId: number) {


    setCompletedLessons((old) => {


      if (old.includes(lessonId)) {

        return old;

      }



      const updated = [
        ...old,
        lessonId
      ];



      localStorage.setItem(
        "completedLessons",
        JSON.stringify(updated)
      );



      return updated;

    });



    addXP(20);


  }







  return (

    <HeroContext.Provider

  value={{
    xp,
    level,
    addXP,
    completedLessons,
    completeLesson,
  }}

>

      {children}

    </HeroContext.Provider>

  );


}







export function useHero() {


  const context = useContext(HeroContext);


  if (!context) {

    throw new Error(
      "useHero must be used inside HeroProvider"
    );

  }


  return context;

}