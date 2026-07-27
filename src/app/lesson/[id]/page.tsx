import NextLessonButton from "@/components/NextLessonButton";
import LessonProgress from "@/components/LessonProgress";
import RewardPopup from "@/components/RewardPopup";
import ChallengeCard from "@/components/ChallengeCard";
import { lessons } from "@/data/lessons";
import { notFound } from "next/navigation";

import LessonIntro from "@/components/LessonIntro";
import DialogueBox from "@/components/DialogueBox";
import QuestionCard from "@/components/QuestionCard";
import CompleteLessonButton from "@/components/CompleteLessonButton";


export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;



 const lesson = lessons.find(
  (item) => item.id === Number(id)
);


  if (!lesson) {
    notFound();
  }


  return (

    <main className="min-h-screen bg-gradient-to-b from-slate-100 to-blue-50 py-10">

      <div className="max-w-5xl mx-auto px-6 space-y-8">
<LessonProgress
  current={lesson.order}
  total={4}
/>

        <LessonIntro
          title={lesson.title}
          world={lesson.world}
          xp={lesson.xp}
          badge={lesson.badge}
        />
<section className="bg-white rounded-3xl shadow-lg p-8">

  <h2 className="text-2xl font-bold text-blue-700 mb-4">
    📖 مقدمة الدرس
  </h2>

  <p className="text-xl leading-9 text-gray-700">
    {lesson.intro}
  </p>

</section>


       <DialogueBox
  speaker="🧒 شيكوو"
  message={
    lesson.story ??
    "رائع يا بطل! استعد للمغامرة التالية."
  }
/>


<ChallengeCard
  challenge={lesson.challenge}
/>
       <QuestionCard
  question={
    lesson.question ??
    "ما أكثر شيء يميزك؟"
  }
  options={
    lesson.options ?? [
      "😊 أحب مساعدة الآخرين",
      "💡 أحب اكتشاف أشياء جديدة",
      "🎨 أحب الإبداع",
      "🏃 أحب التحديات",
    ]
  }
  answer={lesson.answer ?? 0}
/>


<CompleteLessonButton lessonId={lesson.id} />

<RewardPopup
  xp={lesson.xp}
  badge={lesson.badge}
/>

<NextLessonButton
  currentId={lesson.id}
/>

      </div>

    </main>

  );
}