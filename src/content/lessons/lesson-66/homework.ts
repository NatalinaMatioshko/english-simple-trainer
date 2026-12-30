import type { HomeworkMeta } from "../../../types/lesson";

export const lesson66Homework: HomeworkMeta = {
  path: "/hw-66",
  label: "HW66 →",
  summary: "Картки · I'm going to · I want to · одне речення",
};

/** Words Petro did not get from memory on lesson 66. */
export const hw66ChristmasCards = [
  { front: "гірлянди", back: "lights" },
  { front: "ялинкова прикраса", back: "ornament" },
  { front: "сніжинка", back: "snowflake" },
  { front: "імбирне печиво", back: "gingerbread" },
  { front: "глінтвейн", back: "mulled wine" },
  { front: "сани", back: "sleigh" },
  { front: "затишний", back: "cozy" },
] as const;

export const hw66NewYearCards = [
  { front: "новорічний вечір", back: "New Year's Eve" },
  { front: "північ", back: "midnight" },
  { front: "феєрверки", back: "fireworks" },
  { front: "вечірка", back: "party" },
  { front: "ціль", back: "goal" },
  { front: "святкувати", back: "celebrate" },
] as const;

export const hw66Gaps = [
  {
    id: "g1",
    before: "I",
    after: "going to stay at home.",
    answers: ["am", "'m"],
  },
  {
    id: "g2",
    before: "I am going",
    after: "cook salad.",
    answers: ["to"],
  },
  {
    id: "g3",
    before: "I want",
    after: "learn English.",
    answers: ["to"],
  },
  {
    id: "g4",
    before: "Do you want",
    after: "travel next year?",
    answers: ["to"],
  },
  {
    id: "g5",
    before: "Are you going",
    after: "stay at home?",
    answers: ["to"],
  },
  {
    id: "g6",
    before: "There",
    after: "gifts under the Christmas tree.",
    answers: ["are"],
  },
  {
    id: "g7",
    before: "The gifts",
    after: "under the Christmas tree.",
    answers: ["are"],
  },
  {
    id: "g8",
    before: "New Year's",
    after: "is on 31 December.",
    answers: ["Eve"],
  },
] as const;

export const hw66Choices = [
  {
    id: "c1",
    prompt: "When is New Year's Eve?",
    options: ["December 31st.", "January 1st."],
    answer: "December 31st.",
  },
  {
    id: "c2",
    prompt: "Which sentence is correct?",
    options: ["I like celebrate.", "I like celebrating."],
    answer: "I like celebrating.",
  },
  {
    id: "c3",
    prompt: "Which sentence is correct?",
    options: ["I going to stay at home.", "I'm going to stay at home."],
    answer: "I'm going to stay at home.",
  },
] as const;

export const hw66Translate = [
  {
    id: "t1",
    ua: "Я збираюся залишитися вдома.",
    answers: [
      "I'm going to stay at home.",
      "I am going to stay at home.",
      "I'm going to stay at home",
      "I am going to stay at home",
    ],
  },
  {
    id: "t2",
    ua: "Я хочу вивчати англійську.",
    answers: [
      "I want to learn English.",
      "I want to study English.",
      "I want to learn English",
      "I want to study English",
    ],
  },
  {
    id: "t3",
    ua: "Ти збираєшся залишитися вдома?",
    answers: [
      "Are you going to stay at home?",
      "Are you going to stay at home",
    ],
  },
] as const;
