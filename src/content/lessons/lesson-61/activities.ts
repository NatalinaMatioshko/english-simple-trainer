/**
 * Lesson 61 · Gym — interactive activities.
 * Focus: Present Simple (+ / − / ? + he/she/it), gym vocab, collocations.
 */

/** 1 · Warm-up questions (activate go running / go swimming). */
export const gymWarmUpPrompts = [
  "Do you like sport?",
  "Do you go running?",
  "Do you go to the gym?",
  "Do you go swimming?",
  "How often do you do exercise?",
] as const;

/** 4 · Dialogue — read with teacher, then swap roles. */
export const gymDialogueLines = [
  "Trainer: Hello! What is your name?",
  "Student: Hi! My name is Anna.",
  "Trainer: Nice to meet you, Anna. Do you like sport?",
  "Student: Yes, I do. I like running.",
  "Trainer: Great! Can you swim?",
  "Student: Yes, I can.",
  "Trainer: Good. Come on Monday and Friday.",
  "Student: OK. What do I need?",
  "Trainer: A towel and a water bottle.",
  "Student: Thank you!",
] as const;

/** 5A · Fill gaps: do / go / at / on */
export const gymGapDoGoAtOn = [
  {
    id: "g1",
    before: "I",
    after: "exercise every day.",
    answers: ["do"],
    options: ["do", "go", "at", "on"],
  },
  {
    id: "g2",
    before: "She",
    after: "running in the morning.",
    answers: ["goes"],
    options: ["do", "goes", "go", "at", "on"],
  },
  {
    id: "g3",
    before: "He is",
    after: "the gym.",
    answers: ["at"],
    options: ["do", "go", "at", "on"],
  },
  {
    id: "g4",
    before: "I run",
    after: "the treadmill.",
    answers: ["on"],
    options: ["do", "go", "at", "on"],
  },
  {
    id: "g5",
    before: "We go to the gym",
    after: "Monday.",
    answers: ["on"],
    options: ["do", "go", "at", "on", "in"],
  },
] as const;

/** 5B · True / False */
export const gymTrueFalse = [
  {
    id: "tf1",
    prompt: "A trainer helps you at the gym.",
    correctAnswer: "True",
  },
  {
    id: "tf2",
    prompt: "You run on a mat.",
    correctAnswer: "False",
  },
  {
    id: "tf3",
    prompt: "A towel is for water.",
    correctAnswer: "False",
  },
] as const;

/** 5C · Unscramble */
export const gymWordOrder = [
  {
    scramble: "gym / go / I / to / the",
    parts: ["I", "go", "to", "the", "gym."],
    answer: "I go to the gym.",
  },
  {
    scramble: "can / run / you?",
    parts: ["Can", "you", "run?"],
    answer: "Can you run?",
  },
  {
    scramble: "does / she / go / the / to / gym?",
    parts: ["Does", "she", "go", "to", "the", "gym?"],
    answer: "Does she go to the gym?",
  },
] as const;

/**
 * Present Simple interactive · affirmative / negative / questions + he/she/it.
 */
export const gymPresentSimpleGaps = [
  {
    id: "ps1",
    before: "I",
    after: "to the gym twice a week. (+)",
    answers: ["go"],
    options: ["go", "goes", "don't go", "doesn't go"],
  },
  {
    id: "ps2",
    before: "She",
    after: "to the gym on Monday. (+ he/she/it)",
    answers: ["goes"],
    options: ["go", "goes", "don't go", "doesn't go"],
  },
  {
    id: "ps3",
    before: "He",
    after: "on Sunday. (−)",
    answers: ["doesn't go", "does not go"],
    options: ["don't go", "doesn't go", "goes", "go"],
  },
  {
    id: "ps4",
    before: "They",
    after: "exercise every day. (−)",
    answers: ["don't do", "do not do"],
    options: ["don't do", "doesn't do", "do", "does"],
  },
  {
    id: "ps5",
    before: "",
    after: "you go running? (?)",
    answers: ["Do"],
    options: ["Do", "Does", "Are", "Is"],
  },
  {
    id: "ps6",
    before: "",
    after: "she like sport? (? he/she/it)",
    answers: ["Does"],
    options: ["Do", "Does", "Are", "Is"],
  },
  {
    id: "ps7",
    before: "My trainer",
    after: "nice. (be)",
    answers: ["is"],
    options: ["is", "are", "am", "be"],
  },
  {
    id: "ps8",
    before: "I",
    after: "lift heavy weights. (can −)",
    answers: ["can't", "cannot"],
    options: ["can", "can't", "don't", "doesn't"],
  },
] as const;

/** EN → UA translation (interactive). */
export const gymEnToUa = [
  {
    id: "eu1",
    en: "I go to the gym on Monday.",
    answers: [
      "Я ходжу в спортзал у понеділок.",
      "Я йду в спортзал у понеділок.",
      "Я ходжу до спортзалу в понеділок.",
    ],
  },
  {
    id: "eu2",
    en: "She goes running in the morning.",
    answers: [
      "Вона бігає вранці.",
      "Вона ходить бігати вранці.",
      "Вона йде бігати вранці.",
    ],
  },
  {
    id: "eu3",
    en: "He doesn't go to the gym on Sunday.",
    answers: [
      "Він не ходить у спортзал у неділю.",
      "Він не йде в спортзал у неділю.",
      "Він не ходить до спортзалу в неділю.",
    ],
  },
  {
    id: "eu4",
    en: "Do you like sport?",
    answers: ["Ти любиш спорт?", "Ви любите спорт?"],
  },
  {
    id: "eu5",
    en: "I lift weights at the gym.",
    answers: [
      "Я піднімаю гантелі в спортзалі.",
      "Я піднімаю ваги в спортзалі.",
      "Я качаю залізо в спортзалі.",
    ],
  },
  {
    id: "eu6",
    en: "Can you swim?",
    answers: ["Ти вмієш плавати?", "Ви вмієте плавати?", "Ти можеш плавати?"],
  },
] as const;

/**
 * UA → EN · create a sentence.
 * `example` is a model (shown via «приклад» button in fillBlank).
 */
export const gymUaToEnCreate = [
  {
    id: "ue1",
    ua: "Я ходжу в спортзал двічі на тиждень.",
    answers: [
      "I go to the gym twice a week.",
      "I go to the gym two times a week.",
    ],
    example: "I go to the gym twice a week.",
  },
  {
    id: "ue2",
    ua: "Вона любить бігати.",
    answers: [
      "She likes running.",
      "She likes to run.",
      "She likes going running.",
    ],
    example: "She likes running.",
  },
  {
    id: "ue3",
    ua: "Він не ходить у спортзал у неділю.",
    answers: [
      "He doesn't go to the gym on Sunday.",
      "He does not go to the gym on Sunday.",
    ],
    example: "He doesn't go to the gym on Sunday.",
  },
  {
    id: "ue4",
    ua: "Ти вмієш плавати?",
    answers: ["Can you swim?"],
    example: "Can you swim?",
  },
  {
    id: "ue5",
    ua: "Я хочу бути сильним / сильною.",
    answers: [
      "I want to be strong.",
      "I want to be fit.",
    ],
    example: "I want to be strong.",
  },
  {
    id: "ue6",
    ua: "Мій рюкзак у шафці.",
    answers: [
      "My bag is in the locker.",
      "My backpack is in the locker.",
    ],
    example: "My bag is in the locker.",
  },
] as const;

/** 6 · Role-play · gym membership (admin questions). */
export const gymRoleplayAdminPrompts = [
  "What is your name?",
  "What is your phone number?",
  "What is your e-mail address?",
  "Do you like running or swimming?",
  "When do you want to come?",
  "Do you go to the gym every week?",
] as const;

export const gymRoleplayStudentPrompts = [
  "Answer the admin: your name, phone, e-mail.",
  "Say if you like running or swimming.",
  "Say when you want to come (on Monday / on Friday…).",
  "Ask: What do I need? (towel, water bottle…)",
] as const;

/** HW · UA → EN starter set (includes Present Simple). */
export const gymUaTranslate = [
  {
    id: "t1",
    ua: "Я ходжу в спортзал тричі на тиждень.",
    answers: [
      "I go to the gym three times a week.",
      "I go to the gym 3 times a week.",
    ],
  },
  {
    id: "t2",
    ua: "Вона любить тренуватися вранці.",
    answers: [
      "She likes working out in the morning.",
      "She likes training in the morning.",
      "She loves working out in the morning.",
    ],
  },
  {
    id: "t3",
    ua: "Ти ходиш у спортзал?",
    answers: ["Do you go to the gym?"],
  },
  {
    id: "t4",
    ua: "Він не піднімає важкі гантелі.",
    answers: [
      "He doesn't lift heavy weights.",
      "He does not lift heavy weights.",
      "He can't lift heavy weights.",
      "He cannot lift heavy weights.",
    ],
  },
  {
    id: "t5",
    ua: "Ми робимо зарядку щодня.",
    answers: [
      "We do exercise every day.",
      "We do exercises every day.",
    ],
  },
] as const;

export const gymSpeakPrompts = [
  "Do you go to the gym?",
  "How often do you work out?",
  "What do you like doing at the gym?",
  "Do you prefer running or lifting weights?",
] as const;

/** Exit speaking · recycle new gym words with the teacher. */
export const gymVocabSpeakPrompts = [
  "What do you need at the gym? (towel, water bottle, membership…)",
  "Where is your bag? (in the locker)",
  "Do you run on the treadmill or lift weights?",
  "Do you warm up and stretch before a workout?",
  "Is your trainer nice? Are you tired after the gym?",
  "Do you want to be strong and fit?",
  "How often do you do exercise?",
  "Ask your teacher three questions with the new words.",
] as const;
