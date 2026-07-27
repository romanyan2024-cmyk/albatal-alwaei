export interface Lesson {
  id: number;
  title: string;
  world: string;
  worldId: number;
  icon: string;
  order: number;

  description: string;

  intro?: string;
story?: string;
challenge?: string;

question?: string;
options?: string[];
answer?: number;

  xp: number;
  badge: string;
  unlockXP: number;
  completed: boolean;
}

export const lessons: Lesson[] = [

  {
  id: 1,
  title: "من أنا؟",
  world: "غابة الهوية",
  worldId: 1,
  icon: "🌳",
  order: 1,

  description: "اكتشف قيمتك وهويتك الحقيقية.",

  intro:
    "مرحبًا يا بطل! اليوم سنبدأ أول خطوة في رحلة اكتشاف نفسك. هل تعلم أن لكل إنسان قيمة عظيمة؟",

  story:
    "كان هناك طفل يقارن نفسه دائمًا بالآخرين، حتى اكتشف أن الله خلق كل شخص بطريقة فريدة، وأن لكل إنسان مواهب ورسالة خاصة.",

  challenge:
    "اكتب ثلاث صفات جميلة في نفسك، ثم شارك واحدة منها مع أحد أفراد أسرتك.",

  question:
    "ما الذي يجعل الإنسان مميزًا؟",

  options: [
    "ملابسه",
    "ألعابه",
    "الله خلقه بقيمة ورسالة",
    "عدد أصدقائه",
  ],

  answer: 2,

  xp: 20,
  badge: "مكتشف الذات",
  unlockXP: 0,
  completed: false,
},


{
    id: 2,
    title: "أنا مميز",
    world: "غابة الهوية",
    worldId: 1,
    icon: "🌳",
    order: 2,
    description: "لك مواهب وصفات خاصة تجعلك فريدًا.",
    xp: 20,
    badge: "بذرة التميز",
    unlockXP: 20,
    completed: false,
  },


  {
    id: 3,
    title: "هدفي في الحياة",
    world: "غابة الهوية",
    worldId: 1,
    icon: "🌳",
    order: 3,
    description: "اكتشف أن لحياتك هدفًا ورسالة.",
    xp: 30,
    badge: "باحث عن الهدف",
    unlockXP: 40,
    completed: false,
  },


  {
    id: 4,
    title: "قدراتي ومواهبي",
    world: "غابة الهوية",
    worldId: 1,
    icon: "🌳",
    order: 4,
    description: "تعرف على مواهبك وكيف تستخدمها.",
    xp: 25,
    badge: "مكتشف المواهب",
    unlockXP: 70,
    completed: false,
  },

];