/** Lesson 63, second half — English in action: suggestions (Roadmap A1 Unit 9D). */

export const AUDIO_SUG = (track: number) =>
  `${import.meta.env.BASE_URL}sounds/Unit_9/RM_A1_SB_U9_R${track}.mp3`;

export const IMG_SUG = (file: string) =>
  `${import.meta.env.BASE_URL}images/lesson64/${file}`;

export const suggestionFlashcards = [
  { front: "давай щось зробимо", back: "Let's do something!" },
  { front: "може підемо о 7.30?", back: "Shall we go at 7.30?" },
  { front: "чудова ідея", back: "That's a great idea!" },
  { front: "гарна ідея", back: "Good idea." },
  { front: "вибач, мені це не подобається", back: "Sorry, I don't like it." },
  { front: "хм, я був там минулого тижня", back: "Hmm, I went there last week." },
  { front: "коли підемо?", back: "When shall we go?" },
  { front: "куди підемо?", back: "Where shall we go?" },
  { front: "що будемо дивитися?", back: "What shall we watch?" },
] as const;

export const placePhotos = [
  {
    id: "A",
    file: "photo-a.png",
    alt: "A cinema sign: Cinema 2–6",
    place: "the cinema",
  },
  {
    id: "B",
    file: "photo-b.png",
    alt: "Friends sitting at a table in a restaurant",
    place: "a restaurant",
  },
  {
    id: "C",
    file: "photo-c.png",
    alt: "A living room with a television",
    place: "a living room",
  },
] as const;

/** Audio 9.16 · Unit 9 Recording 16. Three conversations. */
export const conversationsTranscript = [
  "1",
  "Let's watch something on TV.",
  "Great! Let's watch this sports programme.",
  "Sorry, I don't like it.",
  "Oh, OK. Let's watch a music programme.",
  "Good idea.",
  "2",
  "Let's do something.",
  "Shall we go to the cinema?",
  "Yeah, what shall we watch?",
  "Let's watch London Story.",
  "OK. When shall we go?",
  "The film starts at eight, so shall we go at seven-thirty?",
  "3",
  "Let's go to a restaurant for dinner.",
  "That's a great idea. Where shall we go?",
  "Let's go to the Spanish restaurant. I like the fish there.",
  "Hmm, I went there last week.",
  "Shall we go to the Thai restaurant?",
  "Great idea. I love that restaurant.",
  "OK, let's meet there at 7.",
] as const;

/** 1b · conversation → photo. */
export const photoMatch = [
  { id: "c1", prompt: "Conversation 1", answer: "C" },
  { id: "c2", prompt: "Conversation 2", answer: "A" },
  { id: "c3", prompt: "Conversation 3", answer: "B" },
] as const;

/** 2a · listen again and choose. */
export const listenChoices = [
  {
    id: "q1",
    prompt: "1 They choose to watch a…",
    options: ["football programme", "music programme"],
    answer: "music programme",
  },
  {
    id: "q2",
    prompt: "2 The film starts at…",
    options: ["7.30", "8.00"],
    answer: "8.00",
  },
  {
    id: "q3",
    prompt: "3 They choose to go to a…",
    options: ["Spanish restaurant", "Thai restaurant"],
    answer: "Thai restaurant",
  },
] as const;

/** 2b · which conversation (1, 2, or 3) each useful phrase comes from. */
export const phraseSources = [
  { id: "p1", phrase: "Let's do something!", conversation: "2" },
  { id: "p2", phrase: "Shall we go at 7.30?", conversation: "2" },
  { id: "p3", phrase: "That's a great idea!", conversation: "3" },
  { id: "p4", phrase: "Good idea.", conversation: "1" },
  { id: "p5", phrase: "Sorry, I don't like it.", conversation: "1" },
  { id: "p6", phrase: "Hmm, I went there last week.", conversation: "3" },
  { id: "p7", phrase: "When shall we go?", conversation: "2" },
  { id: "p8", phrase: "Where shall we go?", conversation: "3" },
  { id: "p9", phrase: "What shall we watch?", conversation: "2" },
] as const;

/** Audio 9.17 · listen and repeat the useful phrases box. */
export const repeatTranscript = [
  "Useful phrases.",
  "Making suggestions.",
  "Let's do something.",
  "Shall we go at seven-thirty?",
  "Saying yes to suggestions.",
  "That's a great idea.",
  "Good idea.",
  "Saying no to suggestions.",
  "Sorry, I don't like it.",
  "Hmm. I went there last week.",
  "Making plans.",
  "When shall we go?",
  "Where shall we go?",
  "What shall we watch?",
] as const;

/**
 * Audio 9.18 · Olivia and Dylan.
 * Book line g is the start. Order checked against Recording 18.
 */
export const suggestionLines = [
  { id: "g", order: 1, text: "Olivia: Let's do something." },
  { id: "j", order: 2, text: "Dylan: OK. What shall we do?" },
  { id: "d", order: 3, text: "Olivia: Shall we walk to the lake?" },
  { id: "a", order: 4, text: "Dylan: Hmm. It's very cold today." },
  { id: "l", order: 5, text: "Olivia: Yeah, you're right. Shall we go to the cinema?" },
  {
    id: "e",
    order: 6,
    text: "Dylan: No, they haven't got any good films today. Let's go to the library.",
  },
  { id: "c", order: 7, text: "Olivia: The library?" },
  { id: "h", order: 8, text: "Dylan: Yeah, let's read some books." },
  { id: "f", order: 9, text: "Olivia: Hmm. I don't like reading." },
  { id: "b", order: 10, text: "Dylan: OK. Shall we play a video game?" },
  { id: "i", order: 11, text: "Olivia: Great idea! What shall we play?" },
  { id: "k", order: 12, text: "Dylan: Let's play this game. You can fly a plane." },
] as const;

export const suggestionTranscript = suggestionLines.map((line) => line.text);

export const weekendSlots = [
  { id: "sat-m", label: "Saturday morning" },
  { id: "sat-a", label: "Saturday afternoon" },
  { id: "sat-e", label: "Saturday evening" },
  { id: "sun-m", label: "Sunday morning" },
  { id: "sun-a", label: "Sunday afternoon" },
  { id: "sun-e", label: "Sunday evening" },
] as const;
