/** Lesson 66 · Christmas and New Year plans. One student + one teacher. Photos: Pexels. */

const IMG = (file: string) =>
  `${import.meta.env.BASE_URL}images/lesson66/${file}`;

/** Words from Lesson 65. Ukrainian on the front, English on the back. */
export const christmasFlashcards = [
  { front: "різдвяна ялинка", back: "Christmas tree" },
  { front: "гірлянди", back: "lights" },
  { front: "зірка", back: "star" },
  { front: "свічка", back: "candle" },
  { front: "ялинкова прикраса", back: "ornament" },
  { front: "сніжинка", back: "snowflake" },
  { front: "імбирне печиво", back: "gingerbread" },
  { front: "глінтвейн", back: "mulled wine" },
  { front: "індичка", back: "turkey" },
  { front: "подарунок", back: "present" },
  { front: "Санта-Клаус", back: "Santa Claus" },
  { front: "сани", back: "sleigh" },
  { front: "список бажань", back: "wishlist" },
  { front: "затишний", back: "cozy" },
  { front: "сніжний", back: "snowy" },
  { front: "Веселого Різдва", back: "Merry Christmas" },
  { front: "щасливих свят", back: "Happy Holidays" },
] as const;

export const nightCards = [
  { file: "eve.jpg", alt: "A calendar that says 31 December", back: "New Year's Eve" },
  { file: "clock.jpg", alt: "A woman holding a clock", back: "midnight" },
  { file: "fireworks.jpg", alt: "Fireworks in the night sky", back: "fireworks" },
  { file: "toast.jpg", alt: "Two people toasting with glasses", back: "champagne" },
] as const;

export const planCards = [
  { file: "crowd.jpg", alt: "A crowd at a night celebration", back: "party" },
  { file: "calendar.jpg", alt: "A January calendar", back: "goal" },
  { file: "toast.jpg", alt: "Two people toasting with glasses", back: "celebrate" },
] as const;

export function photoCard(card: { file: string; alt: string; back: string }) {
  return {
    src: IMG(card.file),
    alt: card.alt,
    back: card.back,
    speak: card.back,
  };
}

export const vocabCheck = [
  {
    id: "q1",
    prompt: "When is New Year's Eve?",
    options: ["December 31st.", "January 1st."],
    answer: "December 31st.",
  },
  {
    id: "q2",
    prompt: "When do you say Happy New Year?",
    options: ["At midnight.", "In the morning."],
    answer: "At midnight.",
  },
] as const;

export const grammarChips = ["usually", "going", "to", "want"] as const;

export const grammarGaps = [
  {
    id: "g1",
    before: "On New Year's Eve, I",
    after: "stay at home.",
    answers: ["usually"],
  },
  {
    id: "g2",
    before: "I am",
    after: "to cook salad.",
    answers: ["going"],
  },
  {
    id: "g3",
    before: "I am going",
    after: "learn English.",
    answers: ["to"],
  },
  {
    id: "g4",
    before: "Next year, I",
    after: "to travel.",
    answers: ["want"],
  },
] as const;

export const modelSentences = [
  {
    scramble: "usually / I / stay / at / home.",
    parts: ["I", "usually", "stay", "at", "home."],
    answer: "I usually stay at home.",
  },
  {
    scramble: "going / I / am / to / cook / salad.",
    parts: ["I", "am", "going", "to", "cook", "salad."],
    answer: "I am going to cook salad.",
  },
  {
    scramble: "want / I / to / learn / English.",
    parts: ["I", "want", "to", "learn", "English."],
    answer: "I want to learn English.",
  },
  {
    scramble: "year, / Next / I / want / to / travel.",
    parts: ["Next", "year,", "I", "want", "to", "travel."],
    answer: "Next year, I want to travel.",
  },
] as const;

export const dialogueLines = [
  "Anna: Hello! How are you?",
  "Ben: I'm good, thank you.",
  "Anna: It is almost midnight. There are fireworks soon.",
  "Ben: Yes. I want to make a wish at midnight.",
  "Anna: Nice! What do you want next year?",
  "Ben: Next year, I want to learn English. I wish you peace, health, and a great year!",
] as const;

export const dialogueQuestions = [
  {
    id: "d1",
    prompt: "When is it in the dialogue?",
    options: ["Almost midnight.", "Christmas morning."],
    answer: "Almost midnight.",
  },
  {
    id: "d2",
    prompt: "What is soon?",
    options: ["Fireworks.", "Presents."],
    answer: "Fireworks.",
  },
  {
    id: "d3",
    prompt: "What does Ben want to do at midnight?",
    options: ["Make a wish.", "Cook salad."],
    answer: "Make a wish.",
  },
  {
    id: "d4",
    prompt: "What does Ben wish Anna?",
    options: ["Peace, health, and a great year.", "A new job."],
    answer: "Peace, health, and a great year.",
  },
] as const;
