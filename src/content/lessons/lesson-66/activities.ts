/** Lesson 66 · Happy New Year. One student + one teacher. Photos: Pexels, free to use. */

const IMG = (file: string) =>
  `${import.meta.env.BASE_URL}images/lesson66/${file}`;

export const warmPhotos = [
  {
    id: "fireworks",
    src: IMG("fireworks.jpg"),
    alt: "Gold and white fireworks in a dark sky",
    caption: "Fireworks",
  },
  {
    id: "party",
    src: IMG("crowd.jpg"),
    alt: "A crowd watching fireworks over a city at night",
    caption: "A New Year party",
  },
  {
    id: "eve",
    src: IMG("eve.jpg"),
    alt: "A wooden calendar showing 31 December, with fruit and green branches",
    caption: "31 December",
  },
] as const;

export const nightCards = [
  { file: "fireworks.jpg", alt: "Fireworks in the night sky", back: "fireworks" },
  { file: "clock.jpg", alt: "A woman holding a small clock", back: "clock" },
  { file: "eve.jpg", alt: "A calendar that says 31 December", back: "New Year's Eve" },
] as const;

export const partyCards = [
  { file: "toast.jpg", alt: "Two people toasting with glasses at a party", back: "party" },
  { file: "calendar.jpg", alt: "A January calendar with a bottle and glasses", back: "calendar" },
  { file: "crowd.jpg", alt: "People watching fireworks together", back: "Happy New Year" },
] as const;

export function photoCard(card: { file: string; alt: string; back: string }) {
  return {
    src: IMG(card.file),
    alt: card.alt,
    back: card.back,
    speak: card.back,
  };
}

export const grammarChips = ["want", "to", "usually", "There", "are"] as const;

export const grammarGaps = [
  { id: "g1", before: "I", after: "to travel next year.", answers: ["want"] },
  { id: "g2", before: "I want", after: "learn English.", answers: ["to"] },
  { id: "g3", before: "On New Year's Eve I", after: "see my family.", answers: ["usually"] },
  { id: "g4", before: "", after: "are fireworks at midnight.", answers: ["There"] },
  { id: "g5", before: "There", after: "fireworks at midnight.", answers: ["are"] },
] as const;

export const modelSentences = [
  {
    scramble: "New / Happy / Year!",
    parts: ["Happy", "New", "Year!"],
    answer: "Happy New Year!",
  },
  {
    scramble: "want / I / to / travel / next / year.",
    parts: ["I", "want", "to", "travel", "next", "year."],
    answer: "I want to travel next year.",
  },
  {
    scramble: "usually / I / see / my / family.",
    parts: ["I", "usually", "see", "my", "family."],
    answer: "I usually see my family.",
  },
  {
    scramble: "are / There / fireworks / at / midnight.",
    parts: ["There", "are", "fireworks", "at", "midnight."],
    answer: "There are fireworks at midnight.",
  },
] as const;

export const vocabCheck = [
  {
    id: "q1",
    prompt: "What do people watch at midnight?",
    options: ["fireworks", "a Christmas tree"],
    answer: "fireworks",
  },
  {
    id: "q2",
    prompt: "What do you say on 1 January?",
    options: ["Happy New Year!", "Merry Christmas!"],
    answer: "Happy New Year!",
  },
] as const;

export const dialogueLines = [
  "Anna: Happy New Year!",
  "Ben: Happy New Year! How was your holiday?",
  "Anna: It was good. I was with my family.",
  "Ben: What did you do on New Year's Eve?",
  "Anna: We had a party. There were fireworks at midnight.",
  "Ben: What do you want next year?",
  "Anna: I want to travel. What about you?",
  "Ben: I want to learn English and play more sport.",
] as const;

export const dialogueQuestions = [
  {
    id: "d1",
    prompt: "Who was Anna with?",
    options: ["Her family.", "Her teacher."],
    answer: "Her family.",
  },
  {
    id: "d2",
    prompt: "What did Anna do on New Year's Eve?",
    options: ["She had a party.", "She was at school."],
    answer: "She had a party.",
  },
  {
    id: "d3",
    prompt: "What was there at midnight?",
    options: ["Fireworks.", "Snow."],
    answer: "Fireworks.",
  },
  {
    id: "d4",
    prompt: "What does Anna want next year?",
    options: ["She wants to travel.", "She wants a new job."],
    answer: "She wants to travel.",
  },
  {
    id: "d5",
    prompt: "What does Ben want?",
    options: ["To learn English and play more sport.", "To buy a house."],
    answer: "To learn English and play more sport.",
  },
] as const;
