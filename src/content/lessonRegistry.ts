import type { LessonRegistryEntry } from "../types/lesson";

/**
 * Single source of truth for content-driven lesson metadata.
 * Full section bodies live under src/content/lessons/lesson-XX/.
 */
export const lessonRegistry: LessonRegistryEntry[] = [
  {
    id: "36",
    number: 36,
    title: "Present Simple · daily verbs",
    level: "A1",
    moduleId: "a1-present",
    order: 36,
    status: "published",
    estimatedMinutes: 50,
    hasHomework: true,
    topic: "I wake up · do / don't · morning, work, lunch, weekend",
    description:
      "ELLLO A1-04: відео Present Simple, listening quiz, complete the sentences, do/don't і speaking про свою рутину з викладачем.",
    legacyRoute: "/lesson-36",
    route: "/lessons/36",
    homeworkPath: "/hw-36",
    load: async () => {
      const mod = await import("./lessons/lesson-36/lesson");
      return mod.lesson36;
    },
  },
  {
    id: "37",
    number: 37,
    title: "Present continuous · now vs every day",
    level: "A1",
    moduleId: "a1-present",
    order: 37,
    status: "published",
    estimatedMinutes: 45,
    hasHomework: true,
    topic: "I work every day · I am working now",
    description:
      "Контраст every day vs now: work/eat/drink/read/talk/sit, маркери часу, speaking з викладачем і дві picture cards.",
    legacyRoute: "/lesson-37",
    route: "/lessons/37",
    homeworkPath: "/hw-37",
    load: async () => {
      const mod = await import("./lessons/lesson-37/lesson");
      return mod.lesson37;
    },
  },
  {
    id: "38",
    number: 38,
    title: "You've got a friend",
    level: "A1",
    moduleId: "a1-present",
    order: 38,
    status: "published",
    estimatedMinutes: 55,
    hasHomework: true,
    topic: "have / has got · describe people",
    description:
      "Unit 4A: describe people з have/has got, поєднай фото й поговори про друга.",
    legacyRoute: "/lesson-38",
    route: "/lessons/38",
    homeworkPath: "/hw-38",
    load: async () => {
      const mod = await import("./lessons/lesson-38/lesson");
      return mod.lesson38;
    },
  },
  {
    id: "43",
    number: 43,
    title: "A long journey",
    level: "A1",
    moduleId: "a1-present",
    order: 43,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: true,
    topic: "travel · Do you…? · leave / arrive · Past Simple preview",
    description:
      "Як ти їздиш на роботу: фото, leave/arrive, Do you…?, слухання Tim і Donna, говоріння й м’який вступ у Past Simple (yesterday).",
    route: "/lessons/43",
    homeworkPath: "/hw-43",
    load: async () => {
      const mod = await import("./lessons/lesson-43/lesson");
      return mod.lesson43;
    },
  },
  {
    id: "44",
    number: 44,
    title: "Food and drink · Order in a café",
    level: "A1",
    moduleId: "a1-present",
    order: 44,
    status: "published",
    estimatedMinutes: 75,
    hasHomework: true,
    topic: "food · drink · frequency · order food and a drink",
    description:
      "Лексика їжі й напоїв, наречення частоти, потім замовлення в кафе.",
    route: "/lessons/44",
    legacyRoute: "/lesson-44",
    homeworkPath: "/hw-44",
    load: async () => {
      const mod = await import("./lessons/lesson-44/lesson");
      return mod.lesson44;
    },
  },
  {
    id: "45",
    number: 45,
    title: "Good and bad habits",
    level: "A1",
    moduleId: "a1-present",
    order: 45,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: true,
    topic: "habits · time expressions · Present Simple he/she/it",
    description:
      "Поєднай часові вирази з картинками, прочитай про Erica і Tina, потім говори про звички іншої людини з he/she + -s.",
    route: "/lessons/45",
    legacyRoute: "/lesson-45",
    homeworkPath: "/hw-45",
    load: async () => {
      const mod = await import("./lessons/lesson-45/lesson");
      return mod.lesson45;
    },
  },
  {
    id: "46",
    number: 46,
    title: "Jobs around the house",
    level: "A1",
    moduleId: "a1-present",
    order: 46,
    status: "published",
    estimatedMinutes: 65,
    hasHomework: true,
    topic: "housework · Present Simple questions Does he/she…?",
    description:
      "Match housework phrases to pictures, listen about Albert and Bella, then ask Does he/she…? questions.",
    route: "/lessons/46",
    legacyRoute: "/lesson-46",
    homeworkPath: "/hw-46",
    load: async () => {
      const mod = await import("./lessons/lesson-46/lesson");
      return mod.lesson46;
    },
  },
  {
    id: "47",
    number: 47,
    title: "Skills",
    level: "A1",
    moduleId: "a1-present",
    order: 47,
    status: "published",
    estimatedMinutes: 70,
    hasHomework: true,
    topic: "skills · can / can’t for ability",
    description:
      "Match skills to photos, listen about Gloria, then ask Can you…? and write club questions.",
    route: "/lessons/47",
    legacyRoute: "/lesson-47",
    homeworkPath: "/hw-47",
    load: async () => {
      const mod = await import("./lessons/lesson-47/lesson");
      return mod.lesson47;
    },
  },
  {
    id: "48",
    number: 48,
    title: "Review · My week",
    level: "A1",
    moduleId: "a1-present",
    order: 48,
    status: "published",
    estimatedMinutes: 55,
    hasHomework: true,
    topic: "Present Simple review · week · Does…?",
    description:
      "Talk about your week: on/in/at, he/she + -s, doesn’t, and short Does…? questions.",
    route: "/lessons/48",
    legacyRoute: "/lesson-48",
    homeworkPath: "/hw-48",
    load: async () => {
      const mod = await import("./lessons/lesson-48/lesson");
      return mod.lesson48;
    },
  },
  {
    id: "49",
    number: 49,
    title: "Review · Yesterday",
    level: "A1",
    moduleId: "a1-present",
    order: 49,
    status: "published",
    estimatedMinutes: 55,
    hasHomework: true,
    topic: "Past Simple review · yesterday story",
    description:
      "Tell your yesterday in 5–7 sentences with was, went, had, got up, worked.",
    route: "/lessons/49",
    legacyRoute: "/lesson-49",
    homeworkPath: "/hw-49",
    load: async () => {
      const mod = await import("./lessons/lesson-49/lesson");
      return mod.lesson49;
    },
  },
  {
    id: "50",
    number: 50,
    title: "English in action · Make requests",
    level: "A1",
    moduleId: "a1-present",
    order: 50,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: true,
    topic: "Can I…? / Can you…? · polite requests",
    description:
      "Make and answer polite requests with housework pictures and short role-plays.",
    route: "/lessons/50",
    legacyRoute: "/lesson-50",
    homeworkPath: "/hw-50",
    load: async () => {
      const mod = await import("./lessons/lesson-50/lesson");
      return mod.lesson50;
    },
  },
  {
    id: "51",
    number: 51,
    title: "Questions · A nice place",
    level: "A1",
    moduleId: "a1-present",
    order: 51,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: true,
    topic: "Wh-questions · places and nature words",
    description:
      "Слова про природу й напрямки, wh-питання про місце, потім розкажи учителю про гарне місце у своїй країні.",
    route: "/lessons/51",
    legacyRoute: "/lesson-51",
    homeworkPath: "/hw-51",
    load: async () => {
      const mod = await import("./lessons/lesson-51/lesson");
      return mod.lesson51;
    },
  },
  {
    id: "52",
    number: 52,
    title: "A good day",
    level: "A1",
    moduleId: "a1-present",
    order: 52,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: true,
    topic: "was / were · there was / there were · months and dates",
    description:
      "David’s five good days, months and ordinal numbers, was / were, then tell your teacher about your good days.",
    route: "/lessons/52",
    legacyRoute: "/lesson-52",
    homeworkPath: "/hw-52",
    load: async () => {
      const mod = await import("./lessons/lesson-52/lesson");
      return mod.lesson52;
    },
  },
  {
    id: "53",
    number: 53,
    title: "How was it?",
    level: "A1",
    moduleId: "a1-present",
    order: 53,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: true,
    topic: "was / were questions · there was / there were questions · adjectives",
    description:
      "Прикметники й протилежності, три короткі діалоги, питання was / were, потім питання й відповіді про день, вихідні й відпустку.",
    route: "/lessons/53",
    legacyRoute: "/lesson-53",
    homeworkPath: "/hw-53",
    load: async () => {
      const mod = await import("./lessons/lesson-53/lesson");
      return mod.lesson53;
    },
  },
  {
    id: "54",
    number: 54,
    title: "English in action · Buy travel tickets",
    level: "A1",
    moduleId: "a1-present",
    order: 54,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: true,
    topic: "buy travel tickets · single / return · What time…? · Which platform…?",
    description:
      "Прочитай табло на станції, послухай Jeff і Helena, вивчи корисні фрази, потім «купи» квиток разом із учителем.",
    route: "/lessons/54",
    legacyRoute: "/lesson-54",
    homeworkPath: "/hw-54",
    load: async () => {
      const mod = await import("./lessons/lesson-54/lesson");
      return mod.lesson54;
    },
  },
  {
    id: "55",
    number: 55,
    title: "When I was young",
    level: "A1",
    moduleId: "a1-present",
    order: 55,
    status: "published",
    estimatedMinutes: 65,
    hasHomework: true,
    topic: "Past Simple regular verbs (-ed) · childhood · school",
    description:
      "Дитячі фото, verb phrases, текст School days, Past Simple -ed, потім розкажи учителю, яким ти був/була малим.",
    route: "/lessons/55",
    legacyRoute: "/lesson-55",
    homeworkPath: "/hw-55",
    load: async () => {
      const mod = await import("./lessons/lesson-55/lesson");
      return mod.lesson55;
    },
  },
  {
    id: "56",
    number: 56,
    title: "You had a bad day",
    level: "A1",
    moduleId: "a1-present",
    order: 56,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: true,
    topic: "Past Simple irregular verbs · didn't · a bad day",
    description:
      "Історія про поганий день, неправильні дієслова, текст про Карлу, потім розкажи учителю про свій поганий день.",
    route: "/lessons/56",
    legacyRoute: "/lesson-56",
    homeworkPath: "/hw-56",
    load: async () => {
      const mod = await import("./lessons/lesson-56/lesson");
      return mod.lesson56;
    },
  },
  {
    id: "57",
    number: 57,
    title: "You had a bad day",
    level: "A1",
    moduleId: "a1-present",
    order: 57,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: true,
    topic: "Past Simple irregular verbs · didn't · a bad day",
    description:
      "Повторення уроку 56 без вступного відео: історія про поганий день, неправильні дієслова, текст про Карлу, потім розкажи учителю про свій поганий день.",
    route: "/lessons/57",
    legacyRoute: "/lesson-57",
    homeworkPath: "/hw-57",
    load: async () => {
      const mod = await import("./lessons/lesson-57/lesson");
      return mod.lesson57;
    },
  },
  {
    id: "58",
    number: 58,
    title: "Good places",
    level: "A1",
    moduleId: "a1-present",
    order: 58,
    status: "published",
    estimatedMinutes: 70,
    hasHomework: true,
    topic: "Past Simple questions · holiday activities · greet people",
    description:
      "Фрази про відпустку, питання Did you…?, розповідь учителю про улюблене місце, потім привітатися і запитати про вихідні.",
    route: "/lessons/58",
    legacyRoute: "/lesson-58",
    homeworkPath: "/hw-58",
    load: async () => {
      const mod = await import("./lessons/lesson-58/lesson");
      return mod.lesson58;
    },
  },
  {
    id: "59",
    number: 59,
    title: "Family photos",
    level: "A1",
    moduleId: "a1-present",
    order: 59,
    status: "published",
    estimatedMinutes: 65,
    hasHomework: true,
    topic: "Object pronouns · prepositions of place · people in a photo",
    description:
      "Прийменники місця, object pronouns (me, him, her…), розмова з учителем про людей на сімейному фото.",
    route: "/lessons/59",
    legacyRoute: "/lesson-59",
    homeworkPath: "/hw-59",
    load: async () => {
      const mod = await import("./lessons/lesson-59/lesson");
      return mod.lesson59;
    },
  },
  {
    id: "60",
    number: 60,
    title: "Hobbies",
    level: "A1",
    moduleId: "a1-present",
    order: 60,
    status: "published",
    estimatedMinutes: 65,
    hasHomework: true,
    topic: "like / enjoy / love / hate + -ing · hobbies",
    description:
      "Хобі та вподобання: like/enjoy/love/hate + -ing, розмова з учителем про те, що ти любиш робити.",
    route: "/lessons/60",
    legacyRoute: "/lesson-60",
    homeworkPath: "/hw-60",
    load: async () => {
      const mod = await import("./lessons/lesson-60/lesson");
      return mod.lesson60;
    },
  },
  {
    id: "61",
    number: 61,
    title: "Gym",
    level: "A1",
    moduleId: "a1-present",
    order: 61,
    status: "published",
    estimatedMinutes: 55,
    hasHomework: true,
    topic: "gym · Present Simple · can/can't · imperatives",
    description:
      "Спортзал: слова, Present Simple (+/−/? + he/she/it), діалог з тренером і рольова гра.",
    route: "/lessons/61",
    legacyRoute: "/lesson-61",
    homeworkPath: "/hw-61",
    load: async () => {
      const mod = await import("./lessons/lesson-61/lesson");
      return mod.lesson61;
    },
  },
  {
    id: "62",
    number: 62,
    title: "Gym · again",
    level: "A1",
    moduleId: "a1-present",
    order: 62,
    status: "published",
    estimatedMinutes: 45,
    hasHomework: false,
    topic: "gym · flashcards · Present Simple · can/can't",
    description:
      "Продовження уроку 61: ті самі картки, речення про картинку, Present Simple і два gym-відео.",
    route: "/lessons/62",
    legacyRoute: "/lesson-62",
    load: async () => {
      const mod = await import("./lessons/lesson-62/lesson");
      return mod.lesson62;
    },
  },
  {
    id: "63",
    number: 63,
    title: "Study habits",
    level: "A1",
    moduleId: "a1-present",
    order: 63,
    status: "published",
    estimatedMinutes: 75,
    hasHomework: true,
    topic: "why / because · Let's / Shall we",
    description:
      "Звички навчання і пропозиції: why і because, Bianca, потім Let's / Shall we, кіно, ресторан і план на вихідні.",
    route: "/lessons/63",
    legacyRoute: "/lesson-63",
    homeworkPath: "/hw-63",
    load: async () => {
      const mod = await import("./lessons/lesson-63/lesson");
      return mod.lesson63;
    },
  },
  {
    id: "64",
    number: 64,
    title: "Study habits · again",
    level: "A1",
    moduleId: "a1-present",
    order: 64,
    status: "published",
    estimatedMinutes: 60,
    hasHomework: false,
    topic: "study phrases · why / because · Let's / Shall we",
    description:
      "Ще раз картки і речення з уроку 63, приклади why/because, потім усе від Audio 9.14 до плану на вихідні.",
    route: "/lessons/64",
    legacyRoute: "/lesson-64",
    load: async () => {
      const mod = await import("./lessons/lesson-64/lesson");
      return mod.lesson64;
    },
  },
  {
    id: "65",
    number: 65,
    title: "Cozy Christmas",
    level: "A1",
    moduleId: "a1-present",
    order: 65,
    status: "published",
    estimatedMinutes: 55,
    hasHomework: false,
    topic: "There is / There are · I like · Christmas",
    description:
      "Різдво: ялинка, стіл, подарунки. There is / There are, I like / I don't like, Present Simple.",
    route: "/lessons/65",
    legacyRoute: "/lesson-65",
    load: async () => {
      const mod = await import("./lessons/lesson-65/lesson");
      return mod.lesson65;
    },
  },
  {
    id: "66",
    number: 66,
    title: "Christmas and New Year plans",
    level: "A1",
    moduleId: "a1-present",
    order: 66,
    status: "published",
    estimatedMinutes: 55,
    hasHomework: true,
    topic: "going to · want to · New Year plans",
    description:
      "Порівняти Різдво і Новий рік, розповісти про 31 грудня і три прості цілі на наступний рік.",
    route: "/lessons/66",
    legacyRoute: "/lesson-66",
    homeworkPath: "/hw-66",
    load: async () => {
      const mod = await import("./lessons/lesson-66/lesson");
      return mod.lesson66;
    },
  },
  {
    id: "67",
    number: 67,
    title: "Goals",
    level: "A1",
    moduleId: "a1-present",
    order: 67,
    status: "published",
    estimatedMinutes: 70,
    hasHomework: false,
    topic: "I'm going to · would like / love to · collocations",
    description:
      "Спочатку закрити урок 66: I'm going to з am. Потім мрії: I'd like to / I'd love to і розмова з учителем.",
    route: "/lessons/67",
    legacyRoute: "/lesson-67",
    load: async () => {
      const mod = await import("./lessons/lesson-67/lesson");
      return mod.lesson67;
    },
  },
];

export function getRegistryEntry(
  lessonId: string,
): LessonRegistryEntry | undefined {
  return lessonRegistry.find((entry) => entry.id === lessonId);
}
