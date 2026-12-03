/**
 * Lesson 61 · Gym — interactive activities.
 * Focus: Present Simple (+ / − / ? + he/she/it), gym vocab, collocations.
 */

export const VIDEO61 = (file: string) =>
  `${import.meta.env.BASE_URL}videos/lesson61/${file}`;

/**
 * Full lyric transcript of Petro's Morning Press.
 * English stays visible; Ukrainian opens only when the line is clicked.
 * Repeats are kept in sung order.
 */
const petroMorningPressLines = [
  "Welcome Petro to the gym",
  "Now we go and begin",
  "We must run every day",
  "To keep the fat away",
  "On the bench we press",
  "To build up the chest",
  "Lifting iron in the zone",
  "Stronger in the bone",
  "Run, lift, get strong",
  "Feel healthy all day long",
  "Run, lift, get strong",
  "Petro is so strong",
  "Run, lift, get strong",
  "Feel healthy all day long",
  "Run, lift, get strong",
  "Petro is so strong",
  "Daily routine at the gym",
  "Getting fit, getting slim",
  "Muscles grow every week",
  "Reach the goal we seek",
  "Bench press once again",
  "Power through the pain",
  "Health is wealth, you know",
  "Watch your power grow",
  "Run, lift, get strong",
  "Feel healthy all day long",
  "Run, lift, get strong",
  "Petro is so strong",
  "Run, lift, get strong",
  "Feel healthy all day long",
  "Run, lift, get strong",
  "Petro is so strong",
  "Final push now, my friend",
  "Petro is so strong",
  "Final push now, my friend",
  "To the very end",
  "Lifting heavy, lifting right",
  "Stronger in the light",
  "Feel the power in your hands",
  "Follow my commands",
  "Petro is getting fit",
  "And this is it",
  "Run, lift, get strong",
  "Feel healthy all day long",
  "Run, lift, get strong",
  "Petro is so strong",
  "Run, lift, get strong",
  "Feel healthy all day long",
  "Run, lift, get strong",
  "Petro is so strong",
  "Good job, Petro",
  "You are so strong",
  "Keep lifting every day",
  "That is the way",
  "Yeah, that's the end of our workout today. You did amazing, Petro. Stay strong. Peace out.",
] as const;

const petroMorningPressUa: Record<
  (typeof petroMorningPressLines)[number],
  string
> = {
  "Welcome Petro to the gym": "Ласкаво просимо, Петро, до спортзалу",
  "Now we go and begin": "Зараз починаємо",
  "We must run every day": "Треба бігати щодня",
  "To keep the fat away": "Щоб не набирати зайве",
  "On the bench we press": "На лаві робимо жим",
  "To build up the chest": "Щоб накачати груди",
  "Lifting iron in the zone": "Піднімаємо залізо в ритмі",
  "Stronger in the bone": "Міцніші до самих кісток",
  "Run, lift, get strong": "Біжи, піднімай, ставай сильним",
  "Feel healthy all day long": "Почувайся здоровим цілий день",
  "Petro is so strong": "Петро такий сильний",
  "Daily routine at the gym": "Щоденна рутина в спортзалі",
  "Getting fit, getting slim": "Стаємо у формі і стрункішими",
  "Muscles grow every week": "М’язи ростуть щотижня",
  "Reach the goal we seek": "Досягаємо мети",
  "Bench press once again": "Знову жим лежачи",
  "Power through the pain": "Сила крізь біль",
  "Health is wealth, you know": "Здоров’я — це багатство, знаєш",
  "Watch your power grow": "Дивись, як росте твоя сила",
  "Final push now, my friend": "Останній ривок, друже",
  "To the very end": "До самого кінця",
  "Lifting heavy, lifting right": "Піднімай важко і правильно",
  "Stronger in the light": "Сильніший на світлі",
  "Feel the power in your hands": "Відчуй силу в руках",
  "Follow my commands": "Слухай мої команди",
  "Petro is getting fit": "Петро стає у формі",
  "And this is it": "І це все",
  "Good job, Petro": "Молодець, Петро",
  "You are so strong": "Ти такий сильний",
  "Keep lifting every day": "Продовжуй піднімати щодня",
  "That is the way": "Ось так і треба",
  "Yeah, that's the end of our workout today. You did amazing, Petro. Stay strong. Peace out.":
    "Так, на сьогодні тренування закінчено. Ти молодець, Петро. Будь сильним. Бувай.",
};

export const petroMorningPressTranscript = petroMorningPressLines.map(
  (en) => ({
    en,
    ua: petroMorningPressUa[en],
  }),
);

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

/** Poster A · labelled cartoon “At the Gym”. */
export const gymPosterLabelGaps = [
  {
    id: "pl1",
    before: "He runs on the",
    after: ".",
    answers: ["treadmill"],
    options: ["treadmill", "locker", "yoga mat", "gym bag"],
  },
  {
    id: "pl2",
    before: "The",
    after: "stands next to the treadmill.",
    answers: ["trainer"],
    options: ["trainer", "locker", "water bottle", "skipping rope"],
  },
  {
    id: "pl3",
    before: "People put bags in the",
    after: ".",
    answers: ["locker"],
    options: ["locker", "treadmill", "weight bench", "pull-up bar"],
  },
  {
    id: "pl4",
    before: "She rides the exercise",
    after: ".",
    answers: ["bike"],
    options: ["bike", "bag", "mat", "rope"],
  },
  {
    id: "pl5",
    before: "The",
    after: "are on the floor next to the weight bench.",
    answers: ["dumbbells"],
    options: ["dumbbells", "lockers", "trainers", "mats"],
  },
  {
    id: "pl6",
    before: "The yoga",
    after: "is purple.",
    answers: ["mat"],
    options: ["mat", "bag", "bike", "bar"],
  },
  {
    id: "pl7",
    before: "I take a water",
    after: "to the gym.",
    answers: ["bottle"],
    options: ["bottle", "rope", "bench", "bar"],
  },
  {
    id: "pl8",
    before: "She jumps with a skipping",
    after: ".",
    answers: ["rope"],
    options: ["rope", "bag", "bike", "mat"],
  },
  {
    id: "pl9",
    before: "My clothes are in the gym",
    after: ".",
    answers: ["bag"],
    options: ["bag", "locker", "bench", "bike"],
  },
  {
    id: "pl10",
    before: "The pull-up",
    after: "is on the wall.",
    answers: ["bar"],
    options: ["bar", "bench", "bag", "bottle"],
  },
  {
    id: "pl11",
    before: "The item with “?” is a",
    after: ".",
    answers: ["barbell"],
    options: ["barbell", "treadmill", "locker", "trainer"],
  },
] as const;

/** Poster B · numbered EnglishClub picture. Look at the number, write the word. */
export const gymPosterNumberGaps = [
  {
    id: "pn1",
    before: "1 is",
    after: ".",
    answers: ["dumbbells"],
  },
  {
    id: "pn2",
    before: "2 is",
    after: ".",
    answers: ["kettlebells", "kettle bells"],
  },
  {
    id: "pn3",
    before: "7 is a punch",
    after: ".",
    answers: ["bag"],
  },
  {
    id: "pn4",
    before: "8 is boxing",
    after: ".",
    answers: ["gloves"],
  },
  {
    id: "pn5",
    before: "9 is a",
    after: ".",
    answers: ["barbell"],
  },
  {
    id: "pn6",
    before: "10 is a battle",
    after: ".",
    answers: ["rope"],
  },
  {
    id: "pn7",
    before: "11 is an exercise",
    after: ".",
    answers: ["ball"],
  },
  {
    id: "pn8",
    before: "13 is a jump",
    after: ".",
    answers: ["rope"],
  },
  {
    id: "pn9",
    before: "15 is a",
    after: ".",
    answers: ["treadmill"],
  },
  {
    id: "pn10",
    before: "16 is a leg",
    after: ".",
    answers: ["press"],
  },
  {
    id: "pn11",
    before: "17 is an exercise",
    after: ".",
    answers: ["bike"],
  },
  {
    id: "pn12",
    before: "18 is a personal",
    after: ".",
    answers: ["trainer"],
  },
  {
    id: "pn13",
    before: "19 is a",
    after: ".",
    answers: ["locker"],
  },
  {
    id: "pn14",
    before: "20 is a gym",
    after: ".",
    answers: ["bag"],
  },
] as const;

/** Full sentences about the posters. Example button shows a model. */
export const gymPosterSentences = [
  {
    id: "psent1",
    ua: "Він бігає на біговій доріжці.",
    answers: [
      "He runs on the treadmill.",
      "He is running on the treadmill.",
    ],
    example: "He runs on the treadmill.",
  },
  {
    id: "psent2",
    ua: "Тренер стоїть біля бігової доріжки.",
    answers: [
      "The trainer stands next to the treadmill.",
      "The trainer is next to the treadmill.",
    ],
    example: "The trainer stands next to the treadmill.",
  },
  {
    id: "psent3",
    ua: "Я кладу спортивну сумку в шафку.",
    answers: [
      "I put my gym bag in the locker.",
      "I put the gym bag in the locker.",
    ],
    example: "I put my gym bag in the locker.",
  },
  {
    id: "psent4",
    ua: "Вона стрибає на скакалці.",
    answers: [
      "She jumps with a skipping rope.",
      "She jumps rope.",
      "She uses a jump rope.",
    ],
    example: "She jumps with a skipping rope.",
  },
  {
    id: "psent5",
    ua: "Йога-килимок на підлозі.",
    answers: [
      "The yoga mat is on the floor.",
      "The yoga mat is on the floor",
    ],
    example: "The yoga mat is on the floor.",
  },
  {
    id: "psent6",
    ua: "Вона їде на велотренажері.",
    answers: [
      "She rides the exercise bike.",
      "She uses the exercise bike.",
    ],
    example: "She rides the exercise bike.",
  },
] as const;

export const gymPosterSpeakPrompts = [
  "Look at poster A. Say three sentences: He runs… / The trainer… / I need…",
  "Look at poster B. Name five numbers: Number 1 is… Number 15 is…",
  "Ask your teacher: Where is the water bottle? Where is the gym bag?",
  "Say what you use: I use dumbbells. I don’t use a punch bag.",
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
