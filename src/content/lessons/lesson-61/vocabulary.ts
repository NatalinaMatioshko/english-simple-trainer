/** Lesson 61 · Gym vocabulary for flashcards + Anki. */

export type GymCard = {
  front: string;
  back: string;
  example?: string;
};

/** Nouns + adjectives — more cards at the start of the lesson. */
export const gymNounAdjFlashcards: readonly GymCard[] = [
  { front: "спортзал", back: "gym", example: "I go to the gym on Monday." },
  { front: "тренер", back: "trainer", example: "My trainer is nice." },
  { front: "вправа", back: "exercise", example: "I do exercise every day." },
  {
    front: "тренування",
    back: "workout",
    example: "I have a workout in the morning.",
  },
  {
    front: "бігова доріжка",
    back: "treadmill",
    example: "I run on the treadmill.",
  },
  { front: "гантелі, ваги", back: "weights", example: "I lift weights." },
  { front: "килимок", back: "mat", example: "The mat is on the floor." },
  {
    front: "пляшка води",
    back: "water bottle",
    example: "I have a water bottle.",
  },
  { front: "рушник", back: "towel", example: "Take a towel." },
  { front: "шафка", back: "locker", example: "My bag is in the locker." },
  {
    front: "абонемент",
    back: "membership",
    example: "I have a gym membership.",
  },
  { front: "сильний", back: "strong", example: "I want to be strong." },
  { front: "здоровий", back: "healthy", example: "Sport is healthy." },
  { front: "втомлений", back: "tired", example: "I am tired after the gym." },
  { front: "у формі", back: "fit", example: "She is fit." },
  // Extra activation from earlier vocab
  { front: "бігати (go +)", back: "go running", example: "I go running." },
  {
    front: "плавати (go +)",
    back: "go swimming",
    example: "I go swimming on Sunday.",
  },
  { front: "спорт", back: "sport", example: "Do you like sport?" },
] as const;

/**
 * Extra words from the opening gym short
 * (https://www.youtube.com/shorts/GfLf2yGQyE4).
 */
export const gymVideoFlashcards: readonly GymCard[] = [
  {
    front: "тренажер / машина",
    back: "machine",
    example: "How do I use this machine?",
  },
  {
    front: "гантелі",
    back: "dumbbells",
    example: "Are you using these dumbbells?",
  },
  {
    front: "підхід (серія вправ)",
    back: "set / sets",
    example: "I usually do three sets.",
  },
  {
    front: "повторення",
    back: "rep / reps",
    example: "I do about 10 reps.",
  },
  {
    front: "легкі ваги",
    back: "light weights",
    example: "I use light weights.",
  },
  {
    front: "тренувати ноги",
    back: "train my legs",
    example: "I'm training my legs.",
  },
  {
    front: "день відпочинку",
    back: "rest day",
    example: "I rest some days. / rest day",
  },
  {
    front: "партнер для тренування",
    back: "workout partner",
    example: "Do you have a workout partner?",
  },
  {
    front: "вільний (тренажер)",
    back: "free",
    example: "Is this machine free?",
  },
  {
    front: "будь ласка / давай (користуйся)",
    back: "go ahead",
    example: "No, go ahead.",
  },
  {
    front: "енергійна музика",
    back: "upbeat music",
    example: "I listen to upbeat music.",
  },
  {
    front: "після тренування",
    back: "after your workout",
    example: "What do you do after your workout?",
  },
] as const;

/** Action verbs. */
export const gymVerbFlashcards: readonly GymCard[] = [
  { front: "бігати", back: "run", example: "I run on the treadmill." },
  { front: "ходити", back: "walk", example: "I walk to the gym." },
  { front: "стрибати", back: "jump", example: "Jump!" },
  { front: "піднімати", back: "lift", example: "I lift weights." },
  {
    front: "розтягуватися",
    back: "stretch",
    example: "Stretch before the workout.",
  },
  {
    front: "розминатися",
    back: "warm up",
    example: "Warm up for five minutes.",
  },
  { front: "тренуватися", back: "work out", example: "I work out twice a week." },
  { front: "пити", back: "drink", example: "Drink water." },
] as const;

/** All cards for Anki export + combined flip decks. */
export const gymAllFlashcards: readonly GymCard[] = [
  ...gymNounAdjFlashcards,
  ...gymVideoFlashcards,
  ...gymVerbFlashcards,
];

/** YouTube Shorts used in the lesson. */
export const gymVideoIds = {
  opener: "GfLf2yGQyE4",
  endShareMachine: "616CEmgHV3U",
  endMembership: "HHth3I2_Aeg",
  endFitLife: "XfPqfJMRpxw",
} as const;

/** HW61 self-study video: https://youtu.be/pGQzIf0Jgwo */
export const hw61GymVocabVideoId = "pGQzIf0Jgwo";

/**
 * Words from the HW61 gym vocabulary video (self-study).
 * Keep A1-friendly; skip slang like love handles / spare tire.
 */
export const hw61VideoFlashcards: readonly GymCard[] = [
  {
    front: "розтягувати м’язи",
    back: "stretch",
    example: "Stretch to warm up before lifting weights.",
  },
  {
    front: "гирі",
    back: "kettlebells",
    example: "These are kettlebells.",
  },
  {
    front: "гантелі",
    back: "dumbbells",
    example: "These are dumbbells.",
  },
  {
    front: "штанга",
    back: "barbell",
    example: "This is a barbell.",
  },
  {
    front: "блини / диски для ваги",
    back: "weight plates",
    example: "Add weight plates to the barbell.",
  },
  {
    front: "бігова доріжка",
    back: "treadmill",
    example: "We can walk or run on the treadmill.",
  },
  {
    front: "динамічна розминка",
    back: "dynamic stretches",
    example: "Do dynamic stretches after brisk walking.",
  },
  {
    front: "кардіо",
    back: "cardio",
    example: "The treadmill is a cardio exercise.",
  },
  {
    front: "велотренажер",
    back: "stationary bike",
    example: "This is a stationary bike.",
  },
  {
    front: "еліптичний тренажер",
    back: "elliptical",
    example: "This one is an elliptical.",
  },
  {
    front: "жим ногами",
    back: "leg press",
    example: "We use the leg press for the lower body.",
  },
  {
    front: "машина Сміта",
    back: "Smith machine",
    example: "The Smith machine is used to squat.",
  },
  {
    front: "присідати",
    back: "squat",
    example: "I can’t do squats on the Smith machine.",
  },
  {
    front: "тяга зверху (для спини)",
    back: "pull-down machine",
    example: "Use the pull-down machine for back muscles.",
  },
  {
    front: "розгинання ніг",
    back: "leg extension",
    example: "The leg extension machine works the quads.",
  },
  {
    front: "квадрицепси",
    back: "quads / quadriceps",
    example: "We exercise our quads.",
  },
  {
    front: "повторення",
    back: "reps / repetitions",
    example: "Do 10 repetitions.",
  },
  {
    front: "підхід",
    back: "set / sets",
    example: "Do three sets of 10 reps.",
  },
  {
    front: "скручування (на прес)",
    back: "crunches",
    example: "I am doing crunches.",
  },
  {
    front: "кубики преса",
    back: "six-pack abs",
    example: "Crunches help you get six-pack abs.",
  },
  {
    front: "особистий тренер",
    back: "personal trainer",
    example: "Your personal trainer adjusts the weight.",
  },
  {
    front: "налаштувати вагу",
    back: "adjust the weight",
    example: "Adjust the weight before you start.",
  },
] as const;

/** HW61 end video: https://youtu.be/KWQb5z82Bc0 */
export const hw61GymActionsVideoId = "KWQb5z82Bc0";

/** Words / actions from the end self-study video. */
export const hw61ActionsFlashcards: readonly GymCard[] = [
  {
    front: "віджимання",
    back: "push-ups",
    example: "I am doing push-ups.",
  },
  {
    front: "присідання",
    back: "squats",
    example: "I am doing squats.",
  },
  {
    front: "жим лежачи",
    back: "bench press",
    example: "I am using the bench press.",
  },
  {
    front: "підтягування",
    back: "pull-ups",
    example: "I am doing pull-ups.",
  },
  {
    front: "планка",
    back: "plank",
    example: "I am holding a plank.",
  },
  {
    front: "берпі",
    back: "burpees",
    example: "I am doing burpees.",
  },
  {
    front: "випади",
    back: "lunges",
    example: "I am doing lunges.",
  },
  {
    front: "віджимання на трицепс",
    back: "tricep dips",
    example: "I am doing tricep dips.",
  },
  {
    front: "станова тяга",
    back: "deadlift",
    example: "I am practicing my deadlift.",
  },
  {
    front: "гребний тренажер",
    back: "rowing machine",
    example: "I am exercising on the rowing machine.",
  },
  {
    front: "резинки / еспандери",
    back: "resistance bands",
    example: "I am using resistance bands.",
  },
  {
    front: "високі коліна",
    back: "high knees",
    example: "I am doing high knees.",
  },
  {
    front: "скакалка",
    back: "jump rope",
    example: "I am jumping rope.",
  },
  {
    front: "стрибки на тумбу",
    back: "box jumps",
    example: "I am doing box jumps.",
  },
  {
    front: "альпініст",
    back: "mountain climbers",
    example: "I am doing mountain climbers.",
  },
  {
    front: "масажний ролик",
    back: "foam roller",
    example: "I am using a foam roller.",
  },
  {
    front: "згинання на біцепс",
    back: "bicep curls",
    example: "I am doing bicep curls.",
  },
  {
    front: "бічна планка",
    back: "side plank",
    example: "I am doing side planks.",
  },
  {
    front: "сісти-лягти",
    back: "sit-ups",
    example: "I am doing sit-ups.",
  },
  {
    front: "канатні хвилі",
    back: "battle ropes",
    example: "I am training with battle ropes.",
  },
  {
    front: "медичний м’яч",
    back: "medicine ball",
    example: "I am exercising with a medicine ball.",
  },
  {
    front: "жим на груди",
    back: "chest press",
    example: "I am using the chest press machine.",
  },
  {
    front: "підйоми на литки",
    back: "calf raises",
    example: "I am doing calf raises.",
  },
  {
    front: "тяга верхнього блоку",
    back: "lat pull-down",
    example: "I am doing a lat pull-down.",
  },
] as const;

/** Vocabulary table rows (EN · UA · example). */
export const gymVocabTable = gymNounAdjFlashcards
  .filter(
    (card) =>
      ![
        "go running",
        "go swimming",
        "sport",
      ].includes(card.back),
  )
  .map((card) => ({
    en: card.back,
    ua: card.front,
    example: card.example ?? "",
  }));
