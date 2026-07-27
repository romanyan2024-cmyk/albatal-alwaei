export interface World {
  id: number;
  name: string;
  icon: string;
  description: string;
  unlockXP: number;
}


export const worlds: World[] = [

  {
    id: 1,
    name: "غابة الهوية",
    icon: "🌳",
    description:
      "رحلة اكتشاف الذات والقيم والمواهب.",
    unlockXP: 0,
  },


  {
    id: 2,
    name: "جبل التحديات",
    icon: "⛰️",
    description:
      "تعلم مواجهة الصعوبات واتخاذ القرارات.",
    unlockXP: 100,
  },


  {
    id: 3,
    name: "قلعة القيادة",
    icon: "🏰",
    description:
      "اكتشف كيف تصبح قائدًا مؤثرًا.",
    unlockXP: 200,
  },


  {
    id: 4,
    name: "مدينة الرسالة",
    icon: "🌟",
    description:
      "اكتشف هدفك واترك أثرًا إيجابيًا.",
    unlockXP: 300,
  },

];