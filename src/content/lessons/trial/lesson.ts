import type { Lesson } from "../../../types/lesson";

/**
 * 15-minute placement talk for a new student. One teacher, one student.
 * Present → past → plans/opinion → a work situation. Stop when they get lost.
 */
export const trialLesson: Lesson = {
  id: "trial",
  number: 0,
  title: "Пробний урок",
  level: "?",
  moduleId: "a1-present",
  order: -1,
  status: "published",
  estimatedMinutes: 15,
  hasHomework: false,
  topic: "placement · present → past → plans → work",
  description:
    "15 хвилин розмови з новим учнем: теперішній час, минуле, плани й думка, коротка робоча ситуація.",
  chips: ["15 min", "Present", "Past", "Plans", "Work"],
  route: "/lessons/trial",
  navLinks: [{ label: "← Back to lessons", path: "/lessons" }],
  flow: [
    { href: "#trial-how", label: "0–2 Вступ" },
    { href: "#trial-now", label: "2–5 Зараз" },
    { href: "#trial-past", label: "5–8 Минуле" },
    { href: "#trial-plans", label: "8–11 Плани" },
    { href: "#trial-work", label: "11–14 Робота" },
    { href: "#trial-notes", label: "Нотатки" },
    { href: "#trial-end", label: "14–15 Підсумок" },
  ],
  sections: [
    {
      type: "text",
      id: "trial-how",
      kicker: "0–2 хв · Вступ",
      title: "Це не іспит",
      description: "Зняти напругу і сказати, навіщо розмова.",
      body: "Скажи українською: «Це не іспит. Поговоримо англійською, щоб я зрозуміла, з чого почати». Потім одразу перейди на англійську.",
      bullets: [
        "Починай просто і підіймай складність, доки учень не почне губитися.",
        "Якщо відповіді короткі й з помилками в базових структурах — іди повільно і не форсуй наступні блоки.",
        "Схема: теперішній час → минуле → плани й думка → робоча ситуація.",
      ],
    },
    {
      type: "speakingPrompt",
      id: "trial-now",
      kicker: "2–5 хв · Теперішній час",
      title: "A1–A2",
      description:
        "Запитай по черзі. Короткі відповіді з базовими помилками — ще не йди в складне.",
      prompts: [
        "Where do you live?",
        "What do you do? Where do you work?",
        "What do you usually do on weekdays?",
        "Why are you learning English?",
      ],
      models: [
        "I live in…",
        "I am a… I work at…",
        "I usually get up at… Then I go to work.",
        "I need English for work. / I want to speak.",
      ],
      hideModels: true,
      note: "A1–A2: може відповісти про себе, навіть якщо речення короткі й з помилками.",
    },
    {
      type: "speakingPrompt",
      id: "trial-past",
      kicker: "5–8 хв · Минуле",
      title: "A2–B1",
      description:
        "Слухай Past Simple, зв’язки then / after that / because і чи розповідь складається з кількох речень.",
      prompts: [
        "What did you do yesterday?",
        "Tell me about your last holiday or day off.",
        "How long have you been learning English? Where did you study before?",
      ],
      models: [
        "Yesterday I went to work. After that I cooked dinner.",
        "Last summer I went to… It was… because…",
        "I have been learning English for… years. I studied at school.",
      ],
      hideModels: true,
      note: "Одне слово yesterday = ще A1. Кілька речень зі зв’язками = A2–B1.",
    },
    {
      type: "speakingPrompt",
      id: "trial-plans",
      kicker: "8–11 хв · Плани й думка",
      title: "B1–B2",
      description:
        "B1 тримає розмову на знайомій темі, іноді з допомогою. B2 пояснює думку і захищає її.",
      prompts: [
        "What are you planning to do next year?",
        "What do you like about your job, and what is difficult?",
        "What would you do if you changed your job?",
      ],
      models: [
        "Next year I am going to… / I would like to…",
        "I like… because… The difficult part is…",
        "If I changed my job, I would…",
      ],
      hideModels: true,
      note: "Якщо плани й would if не йдуть — зупинись. Не тягни блок 4.",
    },
    {
      type: "speakingPrompt",
      id: "trial-work",
      kicker: "11–14 хв · Робоча ситуація",
      title: "Практичне B2",
      description:
        "Ти — колега. Одне завдання: пояснити проблему і запропонувати, що робити далі.",
      prompts: [
        "Imagine I am your colleague. Explain a problem at work and suggest what to do next.",
      ],
      models: [
        "We have a problem with… I think we should… Could you…?",
        "Sorry, could you repeat that?",
      ],
      hideModels: true,
      note: "Дивись: пояснює без довгих пауз · може перепитати · реагує на несподіване питання.",
    },
    {
      type: "custom",
      id: "trial-notes",
      kicker: "Під час розмови",
      title: "Запиши три речі",
      description:
        "Не виправляй усе. Лише це — потім скажеш у підсумку.",
      componentKey: "write-lists",
      props: {
        lists: [
          {
            id: "errors",
            label: "2–3 типові помилки дослівно",
            slots: 3,
            placeholder: "He go to work yesterday.",
          },
          {
            id: "best",
            label: "Найкраще речення",
            slots: 1,
            placeholder: "…",
          },
          {
            id: "stop",
            label: "Де почав довго думати або зупинився",
            slots: 1,
            placeholder: "На past / на would / на робочій ситуації",
          },
        ],
      },
    },
    {
      type: "text",
      id: "trial-end",
      kicker: "14–15 хв · Підсумок",
      title: "Два-три речення учню",
      description:
        "Що вийшло добре і що буде пріоритетом. Оцінюй словник, точність, вільність, взаємодію і зв’язність.",
      body: "«У тебе хороший словниковий запас для роботи, але в говорінні ще є паузи й помилки з минулим часом. Почнемо з розмовної практики й закріплення цих форм».",
      bullets: [
        "Зупинка на теперішньому часі, короткі відповіді → A1–A2. Почати з простих речень про себе.",
        "Теперішній є, минуле з одного-двох речень → A2. Пріоритет: Past Simple і зв’язки.",
        "Розповідь про вчора/відпустку з then / because, плани ще з допомогою → B1.",
        "Плани, думка і would if звучать, робоча ситуація ще з паузами → B1–B2.",
        "Пояснює проблему колезі, перепитує і реагує → B2. Практика саме робочих розмов.",
      ],
    },
  ],
};
