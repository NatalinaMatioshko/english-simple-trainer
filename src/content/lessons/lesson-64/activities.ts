/** Lesson 64 extras. Shared study data stays in lesson 63. */

/** Same words as lesson 63 exercise 2, in new sentences. */
export const extraSentenceGaps = [
  {
    id: "n1",
    before: "1 I look up new words in a",
    after: ".",
    answers: ["dictionary", "Dictionary"],
  },
  {
    id: "n2",
    before: "2 Sorry, I can't",
    after: "the word.",
    answers: ["remember", "Remember"],
  },
  {
    id: "n3",
    before: "3 Our English",
    after: "is in the evening.",
    answers: ["course", "Course"],
  },
  {
    id: "n4",
    before: "4 Write your name on the",
    after: ".",
    answers: ["board", "Board"],
  },
  {
    id: "n5",
    before: "5 We sometimes study in the",
    after: ".",
    answers: ["library", "Library"],
  },
  {
    id: "n6",
    before: "6 I didn't study, so I",
    after: ".",
    answers: ["failed", "Failed"],
  },
  {
    id: "n7",
    before: "7 The",
    after: "is on Friday.",
    answers: ["exam", "Exam"],
  },
  {
    id: "n8",
    before: "8 My brother studied hard and he",
    after: ".",
    answers: ["passed", "Passed"],
  },
] as const;

export const sentenceChips = [
  "dictionary",
  "remember",
  "course",
  "board",
  "library",
  "failed",
  "exam",
  "passed",
] as const;

/** Examples from the lesson 63 why / because grammar box, in parts. */
export const grammarExamples = [
  {
    scramble: "is / you / English / for / Why / difficult?",
    parts: ["Why", "is", "English", "difficult", "for", "you?"],
    answer: "Why is English difficult for you?",
  },
  {
    scramble: "study / Why / English / do / you?",
    parts: ["Why", "do", "you", "study", "English?"],
    answer: "Why do you study English?",
  },
  {
    scramble: "you / English / at / didn't / Why / study / school?",
    parts: ["Why", "didn't", "you", "study", "English", "at", "school?"],
    answer: "Why didn't you study English at school?",
  },
  {
    scramble: "here / do / Why / study / you?",
    parts: ["Why", "do", "you", "study", "here?"],
    answer: "Why do you study here?",
  },
  {
    scramble: "got / you / lessons / Why / have / four / this / week?",
    parts: ["Why", "have", "you", "got", "four", "lessons", "this", "week?"],
    answer: "Why have you got four lessons this week?",
  },
  {
    scramble: "because / English / her / Bianca / studies / she / uses / it / for / work.",
    parts: [
      "Bianca",
      "studies",
      "English",
      "because",
      "she",
      "uses",
      "it",
      "for",
      "her",
      "work.",
    ],
    answer: "Bianca studies English because she uses it for her work.",
  },
  {
    scramble:
      "difficult / Bianca / is / because / English / for / she / can't / remember / all / the / new / words.",
    parts: [
      "English",
      "is",
      "difficult",
      "for",
      "Bianca",
      "because",
      "she",
      "can't",
      "remember",
      "all",
      "the",
      "new",
      "words.",
    ],
    answer:
      "English is difficult for Bianca because she can't remember all the new words.",
  },
] as const;
