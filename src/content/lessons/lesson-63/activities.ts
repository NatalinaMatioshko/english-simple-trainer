/** Lesson 63 — Study habits (Roadmap A1 Unit 9C). One student + one teacher. */

export const AUDIO63 = (track: number) =>
  `${import.meta.env.BASE_URL}sounds/Unit_9/RM_A1_SB_U9_R${track}.mp3`;

export const IMG63 = (file: string) =>
  `${import.meta.env.BASE_URL}images/lesson63/${file}`;

/** Separate book pictures A–L. */
export const studyPictures = [
  { id: "A", file: "picture-a.png", alt: "A woman with books walking to a library" },
  { id: "B", file: "picture-b.png", alt: "Students writing an exam at desks" },
  { id: "C", file: "picture-c.png", alt: "A woman looking at a paper marked fail" },
  { id: "D", file: "picture-d.png", alt: "A teacher writing on the board" },
  { id: "E", file: "picture-e.png", alt: "A student with her hand up and an open book" },
  { id: "F", file: "picture-f.png", alt: "A man holding a paper marked pass" },
  { id: "G", file: "picture-g.png", alt: "Adults sitting in a class with books" },
  { id: "H", file: "picture-h.png", alt: "Hands writing notes on paper" },
  { id: "I", file: "picture-i.png", alt: "A man thinking: What does library mean?" },
  { id: "J", file: "picture-j.png", alt: "A woman looking up a word in a dictionary" },
  { id: "K", file: "picture-k.png", alt: "A woman practising on a computer" },
  { id: "L", file: "picture-l.png", alt: "A woman writing homework at a desk" },
] as const;

/** Phrase number in the book → picture letter. */
export const studyPhrases = [
  { n: "1", phrase: "write on the board", letter: "D", ua: "писати на дошці" },
  { n: "2", phrase: "take a course", letter: "G", ua: "ходити на курс" },
  { n: "3", phrase: "use a dictionary", letter: "J", ua: "користуватися словником" },
  { n: "4", phrase: "take an exam", letter: "B", ua: "складати іспит" },
  { n: "5", phrase: "do my homework", letter: "L", ua: "робити домашнє завдання" },
  { n: "6", phrase: "go to the library", letter: "A", ua: "ходити в бібліотеку" },
  { n: "7", phrase: "make notes", letter: "H", ua: "робити нотатки" },
  { n: "8", phrase: "do online practice", letter: "K", ua: "практикуватися онлайн" },
  { n: "9", phrase: "pass an exam", letter: "F", ua: "скласти іспит" },
  { n: "10", phrase: "fail an exam", letter: "C", ua: "провалити іспит" },
  { n: "11", phrase: "know the answer", letter: "E", ua: "знати відповідь" },
  { n: "12", phrase: "can't remember a word", letter: "I", ua: "не пам’ятати слово" },
] as const;

/** Unit 9 Recording 12 · listen and repeat, book order. */
export const phraseListenTranscript = studyPhrases.map((item) => item.phrase);

export const pictureMatch = [...studyPhrases]
  .sort((a, b) => a.letter.localeCompare(b.letter))
  .map((item) => ({
    id: item.letter,
    prompt: `Picture ${item.letter}`,
    answer: item.phrase,
  }));

export const pictureMatchBank = [
  "take an exam",
  "go to the library",
  "make notes",
  "fail an exam",
  "do my homework",
  "know the answer",
  "write on the board",
  "do online practice",
  "use a dictionary",
  "pass an exam",
  "can't remember a word",
  "take a course",
] as const;

export const studySentenceGaps = [
  {
    id: "s1",
    before: "1 I haven't got a",
    after: ". I use a website on my phone.",
    answers: ["dictionary", "Dictionary"],
  },
  {
    id: "s2",
    before: "2 What does important mean? I can't",
    after: "!",
    answers: ["remember", "Remember", "remember a word"],
  },
  {
    id: "s3",
    before: "3 The",
    after: "is 12 weeks long.",
    answers: ["course", "Course"],
  },
  {
    id: "s4",
    before: "4 Our teacher often writes on the",
    after: ".",
    answers: ["board", "Board"],
  },
  {
    id: "s5",
    before: "5 The",
    after: "in our town is very good.",
    answers: ["library", "Library"],
  },
  {
    id: "s6",
    before: "6 He didn't study, so he",
    after: "the exam.",
    answers: ["failed", "Failed"],
  },
  {
    id: "s7",
    before: "7 I took an English",
    after: "last week. It was very difficult.",
    answers: ["exam", "Exam"],
  },
  {
    id: "s8",
    before: "8 She got 90 percent, so she",
    after: "the exam.",
    answers: ["passed", "Passed"],
  },
] as const;

export const biancaIntro =
  "Every week we ask a student about their reasons for studying English. This week we talked to Bianca Costa.";

export const biancaQuestions = [
  { id: "1", question: "Why do you study English?", answer: "E" },
  { id: "2", question: "Why is English difficult for you?", answer: "D" },
  { id: "3", question: "Why didn't you study English at school?", answer: "B" },
  { id: "4", question: "Why have you got four lessons this week?", answer: "C" },
  { id: "5", question: "Why do you study here?", answer: "A" },
] as const;

export const biancaAnswers = [
  { id: "A", text: "Because the teacher is very good. He knows about my exam." },
  { id: "B", text: "Because I didn't like my English teacher!" },
  { id: "C", text: "Because there is an English exam on Saturday." },
  {
    id: "D",
    text: "Because I can't remember all the new words. And I didn't study English at school.",
  },
  {
    id: "E",
    text: "Because I use it for my work. I often talk to people from other countries.",
  },
] as const;

/** Unit 9 Recording 13 · Bianca's answers, in question order. */
export const biancaListenTranscript = [
  "Why do you study English? Because I use it for my work. I often talk to people from other countries.",
  "Why is English difficult for you? Because I can't remember all the new words. And I didn't study English at school.",
  "Why didn't you study English at school? Because I didn't like my English teacher!",
  "Why have you got four lessons this week? Because there is an English exam on Saturday.",
  "Why do you study here? Because the teacher is very good. He knows about my exam.",
] as const;

export const biancaFollowUps = [
  {
    id: "b1",
    before: "1 Why does Bianca use English for work? Because",
    after: ".",
    answers: [
      "she often talks to people from other countries",
      "she often talks to people from other countries.",
      "I often talk to people from other countries",
    ],
  },
  {
    id: "b2",
    before: "2 Why is Bianca busy on Saturday? Because",
    after: ".",
    answers: [
      "there is an English exam",
      "there is an English exam on Saturday",
      "she has an English exam",
      "she has an English exam on Saturday",
    ],
  },
  {
    id: "b3",
    before: "3 Why does Bianca like her English teacher? Because",
    after: ".",
    answers: [
      "he is very good",
      "he is very good and he knows about her exam",
      "he knows about her exam",
      "the teacher is very good",
    ],
  },
] as const;

export const whyExamples = [
  { id: "w1", before: "1", after: "", answers: ["Why do you study English?"], example: "Why do you study English?" },
  {
    id: "w2",
    before: "2",
    after: "",
    answers: ["Why didn't you study English at school?"],
    example: "Why didn't you study English at school?",
  },
  { id: "w3", before: "3", after: "", answers: ["Why do you study here?"], example: "Why do you study here?" },
  {
    id: "w4",
    before: "4",
    after: "",
    answers: ["Why have you got four lessons this week?"],
    example: "Why have you got four lessons this week?",
  },
] as const;

/** Unit 9 Recording 14. */
export const becauseListenTranscript = [
  "I study English because I need it for my job.",
  "I study English because I want to travel.",
  "I study English because I'd like to take an exam.",
] as const;

export const dialogueGaps = [
  { id: "d1", before: "Esma: Why", after: "study English, Pierre?", answers: ["do you", "Do you"] },
  { id: "d2", before: "Pierre:", after: "I like watching films in English. How about you?", answers: ["Because", "because"] },
  { id: "d3", before: "Esma: I study because", after: "like travelling and I can use English in lots of countries.", answers: ["I"] },
  { id: "d4", before: "Pierre:", after: "do you study?", answers: ["Where", "where"] },
  { id: "d5", before: "Esma: I take a course at the university. Pierre:", after: "do you study there?", answers: ["Why", "why"] },
  { id: "d6", before: "Esma: Because", after: "near my house.", answers: ["it's", "It’s", "its"] },
  { id: "d7", before: "", after: "you go to a class?", answers: ["Do", "do"] },
  { id: "d8", before: "Pierre: No,", after: "I'm very busy at work.", answers: ["because", "Because"] },
  { id: "d9", before: "Pierre:", after: "do you like that game?", answers: ["Why", "why"] },
  { id: "d10", before: "Esma: I like it", after: "it helps me with my vocabulary.", answers: ["because", "Because"] },
] as const;

/** Unit 9 Recording 15 · the completed conversation. */
export const dialogueTranscript = [
  "Esma: Why do you study English, Pierre?",
  "Pierre: Because I like watching films in English. How about you?",
  "Esma: I study because I like travelling and I can use English in lots of countries.",
  "Pierre: Where do you study?",
  "Esma: I take a course at the university.",
  "Pierre: Why do you study there?",
  "Esma: Because it's near my house. Do you go to a class?",
  "Pierre: No, because I'm very busy at work.",
  "Esma: How do you study then?",
  "Pierre: I often play games in English on my phone. Do you know any good games?",
  "Esma: Yes, I often play Language Crab.",
  "Pierre: Why do you like that game?",
  "Esma: I like it because it helps me with my vocabulary.",
] as const;

export const studySpeakPrompts = [
  "Ask your teacher: When do you study?",
  "Ask: Do you study at home?",
  "Ask: Why do you study English?",
  "Answer one question with because.",
  "Ask a question about your teacher’s answer. Use Why…?",
] as const;
