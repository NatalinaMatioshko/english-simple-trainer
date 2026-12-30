/** Lesson 67 · Roadmap A1 Unit 10A Goals. One student + one teacher. */

/** Close lesson 66 before would like. */
export const revisionGaps = [
  {
    id: "r1",
    before: "I",
    after: "going to stay at home.",
    answers: ["am", "'m"],
  },
  {
    id: "r2",
    before: "I am going",
    after: "cook salad.",
    answers: ["to"],
  },
  {
    id: "r3",
    before: "I want",
    after: "learn English.",
    answers: ["to"],
  },
  {
    id: "r4",
    before: "Are you going",
    after: "stay at home?",
    answers: ["to"],
  },
  {
    id: "r5",
    before: "There",
    after: "gifts under the Christmas tree.",
    answers: ["are"],
  },
] as const;

export const revisionDateChoices = [
  {
    id: "d1",
    prompt: "When is New Year's Eve?",
    options: ["December 31st.", "January 1st."],
    answer: "December 31st.",
  },
  {
    id: "d2",
    prompt: "When is New Year's Day?",
    options: ["January 1st.", "December 31st."],
    answer: "January 1st.",
  },
  {
    id: "d3",
    prompt: "Which sentence is correct?",
    options: ["I like celebrate.", "I like celebrating."],
    answer: "I like celebrating.",
  },
] as const;


export const AUDIO67 = (track: number) =>
  `${import.meta.env.BASE_URL}sounds/Unit_10/RM_A1_SB_U10_R${track}.mp3`;

const IMG67 = (file: string) =>
  `${import.meta.env.BASE_URL}images/lesson67/${file}`;

/** Photos A–E from Unit 10A. */
export const goalPhotos = [
  {
    id: "A",
    file: "photo-a.png",
    src: IMG67("photo-a.png"),
    alt: "Two men shaking hands in a café",
    caption: "A",
    speaker: "3 Matthew",
  },
  {
    id: "B",
    file: "photo-b.png",
    src: IMG67("photo-b.png"),
    alt: "A woman playing tennis",
    caption: "B",
    speaker: "6 Maria",
  },
  {
    id: "C",
    file: "photo-c.png",
    src: IMG67("photo-c.png"),
    alt: "A woman with a backpack looking at mountains and a lake",
    caption: "C",
    speaker: "9 Stella",
  },
  {
    id: "D",
    file: "photo-d.png",
    src: IMG67("photo-d.png"),
    alt: "A man reading a book at a café table",
    caption: "D",
    speaker: "2 Andy",
  },
  {
    id: "E",
    file: "photo-e.png",
    src: IMG67("photo-e.png"),
    alt: "A woman holding an OPEN sign in a shop window",
    caption: "E",
    speaker: "1 Natalie",
  },
] as const;

/** Unit 10 Recording 1 · ten speakers, book order. */
export const goalsListenTranscript = [
  "Natalie: I'd like to start a business. I like making clothes and I'd love to open a shop and sell them to people.",
  "Andy: I love reading, so I'd like to join a club and talk to people about books. My friends don't like reading!",
  "Matthew: I moved to a new city last month, so I'd like to make some new friends. I love talking to friends!",
  "Lars: I'd love to change jobs. My job is very difficult, and my manager is never happy. I don't like working there.",
  "Denise: My office is far from our flat. I leave home at 7 in the morning and arrive home at 9 in the evening. I'd like to spend more time with my family, because I never see them from Monday to Friday.",
  "Maria: I always eat unhealthy food and I never exercise. I'd like to try a new sport and get healthy.",
  "Brad: We'd love to have children, but our flat is very small, so we're going to buy a house.",
  "Justine: Our new flat is very small, so we need to sell some things. Maybe our old books?",
  "Stella: I hate living in the city. I'd love to build a house near a lake and walk in the mountains every day!",
  "Hilal: I live in a small village and I hate it. There isn't a cinema and there are no restaurants. I'd love to move to a big city.",
] as const;

/** 2a · only five of the ten speakers are in the photos. */
export const speakerOptions = [
  "1 Natalie",
  "2 Andy",
  "3 Matthew",
  "6 Maria",
  "9 Stella",
] as const;

export type GoalsReadingPart =
  | { text: string }
  | { n: number; verb: string; answers: string[] };

/** 2b · the book text, with the numbered collocation gaps. */
export const goalsReading: Array<{ name: string; parts: GoalsReadingPart[] }> = [
  {
    name: "Natalie",
    parts: [
      { text: "I'd like to " },
      { n: 1, verb: "start", answers: ["a business", "business"] },
      {
        text: ". I like making clothes and I'd love to open a shop and sell them to people.",
      },
    ],
  },
  {
    name: "Andy",
    parts: [
      { text: "I love reading, so I'd like to " },
      { n: 2, verb: "join", answers: ["a club", "club"] },
      {
        text: " and talk to people about books. My friends don't like reading!",
      },
    ],
  },
  {
    name: "Matthew",
    parts: [
      { text: "I moved to a new city last month, so I'd like to " },
      { n: 3, verb: "make some", answers: ["new friends", "friends"] },
      { text: ". I love talking to friends!" },
    ],
  },
  {
    name: "Lars",
    parts: [
      { text: "I'd love to " },
      { n: 4, verb: "change", answers: ["jobs"] },
      {
        text: ". My job is very difficult, and my manager is never happy. I don't like working there.",
      },
    ],
  },
  {
    name: "Denise",
    parts: [
      {
        text: "My office is far from our flat. I leave home at 7 in the morning and arrive home at 9 in the evening. I'd like to ",
      },
      { n: 5, verb: "spend more time with", answers: ["my family", "family"] },
      {
        text: ", because I never see them from Monday to Friday!",
      },
    ],
  },
  {
    name: "Maria",
    parts: [
      { text: "I always eat unhealthy food and I never exercise. I'd like to " },
      { n: 6, verb: "try a new", answers: ["sport"] },
      { text: " and get healthy." },
    ],
  },
  {
    name: "Brad",
    parts: [
      { text: "We'd love to " },
      { n: 7, verb: "have", answers: ["children"] },
      { text: ", but our flat is very small, so we're going to buy a house." },
    ],
  },
  {
    name: "Justine",
    parts: [
      { text: "Our new flat is very small, so we need to " },
      { n: 8, verb: "sell", answers: ["some things", "things"] },
      { text: ". Maybe our old books?" },
    ],
  },
  {
    name: "Stella",
    parts: [
      { text: "I hate living in the city. I'd love to " },
      { n: 9, verb: "build", answers: ["a house", "house"] },
      { text: " near a lake and walk in the mountains every day!" },
    ],
  },
  {
    name: "Hilal",
    parts: [
      {
        text: "I live in a small village and I hate it. There isn't a cinema and there are no restaurants. I'd love to ",
      },
      { n: 10, verb: "move to", answers: ["a big city", "the city", "big city"] },
      { text: "." },
    ],
  },
];

/** 2b · the words after the highlighted verb. */
export const goalGaps = [
  {
    id: "g1",
    before: "Natalie: I'd like to start",
    after: ". I like making clothes and I'd love to open a shop and sell them to people.",
    answers: ["a business", "business"],
  },
  {
    id: "g2",
    before: "Andy: I love reading, so I'd like to join",
    after: "and talk to people about books. My friends don't like reading!",
    answers: ["a club", "club"],
  },
  {
    id: "g3",
    before: "Matthew: I moved to a new city last month, so I'd like to make some",
    after: ". I love talking to friends!",
    answers: ["new friends", "friends"],
  },
  {
    id: "g4",
    before: "Lars: I'd love to change",
    after: ". My job is very difficult, and my manager is never happy. I don't like working there.",
    answers: ["jobs"],
  },
  {
    id: "g5",
    before: "Denise: I'd like to spend more time with",
    after: ", because I never see them from Monday to Friday!",
    answers: ["my family", "family"],
  },
  {
    id: "g6",
    before: "Maria: I'd like to try a new",
    after: "and get healthy.",
    answers: ["sport"],
  },
  {
    id: "g7",
    before: "Brad: We'd love to have",
    after: ", but our flat is very small, so we're going to buy a house.",
    answers: ["children"],
  },
  {
    id: "g8",
    before: "Justine: Our new flat is very small, so we need to sell",
    after: ". Maybe our old books?",
    answers: ["some things", "things"],
  },
  {
    id: "g9",
    before: "Stella: I'd love to build",
    after: "near a lake and walk in the mountains every day!",
    answers: ["a house", "house"],
  },
  {
    id: "g10",
    before: "Hilal: I'd love to move to",
    after: ".",
    answers: ["a big city", "the city", "big city"],
  },
] as const;

/** Unit 10 Recording 2 · listen and repeat. */
export const phraseRepeatTranscript = [
  "start a business",
  "join a club",
  "make new friends",
  "change jobs",
  "spend more time with my family",
  "try a new sport",
  "have children",
  "sell some things",
  "build a house",
  "move to a big city",
] as const;

export const collocationVerbs = [
  "build",
  "change",
  "have",
  "join",
  "make",
  "move",
  "sell",
  "spend",
  "start",
  "try",
] as const;

/** 3a · same verbs, new phrases. */
export const newPhraseGaps = [
  { id: "c1", before: "1", after: "my small car for a big car", answers: ["change"] },
  { id: "c2", before: "2", after: "something different", answers: ["try"] },
  { id: "c3", before: "3", after: "friends with someone at work", answers: ["make"] },
  { id: "c4", before: "4", after: "some books on the internet", answers: ["sell"] },
  { id: "c5", before: "5", after: "a sports team", answers: ["join"] },
  { id: "c6", before: "6", after: "time with my parents", answers: ["spend"] },
  { id: "c7", before: "7", after: "a son or a daughter", answers: ["have"] },
  { id: "c8", before: "8", after: "a small company", answers: ["start"] },
  { id: "c9", before: "9", after: "to a small village", answers: ["move"] },
  { id: "c10", before: "10", after: "a desk for my bedroom", answers: ["build"] },
] as const;

/** Unit 10 Recording 3. */
export const newPhraseTranscript = [
  "change my small car for a big car",
  "try something different",
  "make friends with someone at work",
  "sell some books on the internet",
  "join a sports team",
  "spend time with my parents",
  "have a son or a daughter",
  "start a small company",
  "move to a small village",
  "build a desk for my bedroom",
] as const;

/** 5 · grammar box, teacher's book order. */
export const grammarGaps = [
  { id: "gr1", before: "+ ", after: "like to start a business.",     answers: ["I'd", "I would", "I 'd"] },
  { id: "gr2", before: "I would / I'd like", after: "start a business.", answers: ["to"] },
  { id: "gr3", before: "− ", after: "love to change jobs.", answers: ["I'd", "I would", "I 'd"] },
  { id: "gr4", before: "I would / I'd love", after: "change jobs.", answers: ["to"] },
  { id: "gr5", before: "? ", after: "like to go to a cold place.", answers: ["I wouldn't", "I would not"] },
  { id: "gr6", before: "I wouldn't like", after: "go to a cold place.", answers: ["to"] },
  { id: "gr7", before: "", after: "you like to have more money?", answers: ["Would"] },
  { id: "gr8", before: "Would you like", after: "have more money?", answers: ["to"] },
  { id: "gr9", before: "What", after: "you like to do?", answers: ["would"] },
  { id: "gr10", before: "What would you like", after: "do?", answers: ["to"] },
  { id: "gr11", before: "When", after: "you like to start your business?", answers: ["would"] },
  { id: "gr12", before: "When would you like", after: "start your business?", answers: ["to"] },
] as const;

/** 6a · Unit 10 Recording 4. Heard sentence is the answer. */
export const hearChoice = [
  {
    id: "h1",
    prompt: "1",
    options: ["I like being a nurse.", "I'd like to be a nurse."],
    answer: "I like being a nurse.",
  },
  {
    id: "h2",
    prompt: "2",
    options: [
      "What would you like to do at the weekend?",
      "What do you like doing at the weekend?",
    ],
    answer: "What would you like to do at the weekend?",
  },
  {
    id: "h3",
    prompt: "3",
    options: ["We love living in the city.", "We'd love to live in the city."],
    answer: "We'd love to live in the city.",
  },
  {
    id: "h4",
    prompt: "4",
    options: ["I'd like to live near the sea.", "I like living near the sea."],
    answer: "I like living near the sea.",
  },
] as const;

export const hearTranscript = [
  "I like being a nurse.",
  "What would you like to do at the weekend?",
  "We'd love to live in the city.",
  "I like living near the sea.",
] as const;

/** 7 · choose the correct alternative, then listen. */
export const interviewChoices = [
  {
    id: "i1",
    prompt: "Interviewer: What ___ you like to do in the future?",
    options: ["do", "would"],
    answer: "would",
  },
  {
    id: "i2",
    prompt: "Wayne: ___ to start a business.",
    options: ["I love", "I'd like"],
    answer: "I'd like",
  },
  {
    id: "i3",
    prompt: "Wayne: I ___ cooking, so I'd love to have a restaurant.",
    options: ["love", "'d love"],
    answer: "love",
  },
  {
    id: "i4",
    prompt: "Wayne: so I'd love ___ a restaurant.",
    options: ["to have", "having"],
    answer: "to have",
  },
  {
    id: "i5",
    prompt: "Interviewer: What food ___ you like to make at your restaurant?",
    options: ["would", "are"],
    answer: "would",
  },
  {
    id: "i6",
    prompt: "Wayne: I would like to ___ Italian food.",
    options: ["make", "making"],
    answer: "make",
  },
  {
    id: "i7",
    prompt: "Wayne: My family is from Italy, so ___ Italian food.",
    options: ["I'd love", "I love"],
    answer: "I love",
  },
  {
    id: "i8",
    prompt: "Interviewer: What would you like ___ in the future?",
    options: ["to do", "do"],
    answer: "to do",
  },
  {
    id: "i9",
    prompt: "Vanessa: ___ travelling, so I'd like to travel around the world.",
    options: ["I love", "I'd love"],
    answer: "I love",
  },
  {
    id: "i10",
    prompt: "Vanessa: so ___ to travel around the world for six months.",
    options: ["I'd like", "I'd like to"],
    answer: "I'd like",
  },
  {
    id: "i11",
    prompt: "Interviewer: Where ___ like to go?",
    options: ["would you", "I would you"],
    answer: "would you",
  },
  {
    id: "i12",
    prompt: "Vanessa: I'd like ___ to lots of countries!",
    options: ["to go", "go"],
    answer: "to go",
  },
  {
    id: "i13",
    prompt: "Vanessa: But ___ eating Chinese food,",
    options: ["I love", "I'd love"],
    answer: "I love",
  },
  {
    id: "i14",
    prompt: "Vanessa: so I'd like ___ to China.",
    options: ["to go", "go"],
    answer: "to go",
  },
] as const;

/** Unit 10 Recording 5 · the completed interviews. */
export const interviewTranscript = [
  "Interviewer: What would you like to do in the future?",
  "Wayne: I'd like to start a business. I love cooking, so I'd love to have a restaurant.",
  "Interviewer: What food would you like to make at your restaurant?",
  "Wayne: I would like to make Italian food. My family is from Italy, so I love Italian food.",
  "Interviewer: What would you like to do in the future?",
  "Vanessa: I love travelling, so I'd like to travel around the world for six months.",
  "Interviewer: Where would you like to go?",
  "Vanessa: I'd like to go to lots of countries! But I love eating Chinese food, so I'd like to go to China.",
] as const;

export const trueForYouStems = [
  "sing and dance on TV",
  "have more brothers and sisters",
  "play video games after class",
  "be a doctor",
  "travel around the world by boat",
  "learn another language",
] as const;

export const prepareQuestions = [
  "start a business?",
  "travel around the world?",
  "write a book?",
  "learn to dance?",
] as const;
