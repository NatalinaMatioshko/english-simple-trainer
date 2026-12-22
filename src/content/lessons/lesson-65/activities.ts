/** Lesson 65 · Cozy Christmas. One student + one teacher. Photos: Pexels, free to use. */

const IMG = (file: string) =>
  `${import.meta.env.BASE_URL}images/lesson65/${file}`;

export const warmPhotos = [
  {
    id: "tree",
    src: IMG("cozy.jpg"),
    alt: "A living room with a Christmas tree, a star, lights, and a fireplace",
    caption: "A Christmas tree",
  },
  {
    id: "table",
    src: IMG("table.jpg"),
    alt: "A long holiday table with candles, glasses, and red napkins",
    caption: "A Christmas table",
  },
  {
    id: "street",
    src: IMG("street.jpg"),
    alt: "A snowy street at night with star lights",
    caption: "A snowy street",
  },
] as const;

export const decorationCards = [
  { file: "tree.jpg", alt: "Close-up of a green Christmas tree with baubles and lights", back: "Christmas tree" },
  { file: "lights.jpg", alt: "Small warm lights on holiday leaves and a bauble", back: "lights" },
  { file: "star.jpg", alt: "A gold star on top of a Christmas tree", back: "star" },
  { file: "candle.jpg", alt: "A white candle with a flame", back: "candle" },
  { file: "ornament.jpg", alt: "Orange and silver Christmas baubles", back: "ornament" },
  { file: "snowflake.jpg", alt: "A close-up of one snowflake", back: "snowflake" },
] as const;

export const foodCards = [
  { file: "gingerbread.jpg", alt: "Small gingerbread houses in snow", back: "gingerbread" },
  { file: "wine.jpg", alt: "A glass of red mulled wine with orange and cinnamon", back: "mulled wine" },
  { file: "turkey.jpg", alt: "A roast turkey on a festive table", back: "turkey" },
] as const;

export const giftCards = [
  { file: "present.jpg", alt: "Wrapped Christmas presents in green, blue, and cream paper", back: "present" },
  { file: "santa.jpg", alt: "A Santa Claus figure with a lantern and lights", back: "Santa Claus" },
  { file: "sleigh.jpg", alt: "A wooden sleigh full of presents", back: "sleigh" },
  { file: "wishlist.jpg", alt: "A red box that says Letters to Santa, with envelopes", back: "wishlist" },
] as const;

export const vibeCards = [
  { file: "cozy.jpg", alt: "A warm living room with a tree, blankets, and a fireplace", back: "cozy" },
  { file: "street.jpg", alt: "Snow falling on a street at night", back: "snowy" },
] as const;

export function photoCard(
  card: { file: string; alt: string; back: string },
) {
  return {
    src: IMG(card.file),
    alt: card.alt,
    back: card.back,
    speak: card.back,
  };
}

/** Fixed model sentences, not the student's own opinion. */
export const grammarGaps = [
  { id: "g1", before: "There", after: "a big tree in my room.", answers: ["is"] },
  { id: "g2", before: "There", after: "lights on the tree.", answers: ["are"] },
  { id: "g3", before: "There", after: "candles on the table.", answers: ["are"] },
  { id: "g4", before: "I", after: "mulled wine.", answers: ["like"] },
  { id: "g5", before: "I", after: "cold weather.", answers: ["don't like", "do not like"] },
  { id: "g6", before: "I", after: "stay at home.", answers: ["usually"] },
  { id: "g7", before: "I", after: "a present.", answers: ["give"] },
] as const;

export const grammarChips = ["is", "are", "like", "don't like", "usually", "give"] as const;

export const modelSentences = [
  {
    scramble: "is / There / a / big / tree / in / my / room.",
    parts: ["There", "is", "a", "big", "tree", "in", "my", "room."],
    answer: "There is a big tree in my room.",
  },
  {
    scramble: "are / There / lights / on / the / tree.",
    parts: ["There", "are", "lights", "on", "the", "tree."],
    answer: "There are lights on the tree.",
  },
  {
    scramble: "like / I / mulled / wine.",
    parts: ["I", "like", "mulled", "wine."],
    answer: "I like mulled wine.",
  },
  {
    scramble: "don't / I / like / cold / weather.",
    parts: ["I", "don't", "like", "cold", "weather."],
    answer: "I don't like cold weather.",
  },
  {
    scramble: "usually / I / stay / at / home.",
    parts: ["I", "usually", "stay", "at", "home."],
    answer: "I usually stay at home.",
  },
  {
    scramble: "give / I / a / present.",
    parts: ["I", "give", "a", "present."],
    answer: "I give a present.",
  },
] as const;

export const vocabCheck = [
  {
    id: "q1",
    prompt: "What do you put on a Christmas tree?",
    options: ["lights, ornaments, and a star", "turkey and a sleigh"],
    answer: "lights, ornaments, and a star",
  },
  {
    id: "q2",
    prompt: "What do you drink when it is cold?",
    options: ["mulled wine, tea, or coffee", "a present and a snowflake"],
    answer: "mulled wine, tea, or coffee",
  },
] as const;

export const dialogueLines = [
  "Mia: Hello! How are you?",
  "Leo: I'm good, thank you.",
  "Mia: Look at this picture. There is a big tree. There are lights on the tree.",
  "Leo: Yes, and there is a star. It is snowy outside.",
  "Mia: What is on the table?",
  "Leo: There is turkey and gingerbread. There are candles too.",
  "Mia: I like gingerbread. I don't like cold weather.",
  "Leo: I usually stay at home. I like a cozy room.",
] as const;

export const dialogueQuestions = [
  {
    id: "d1",
    prompt: "What is on the tree?",
    options: ["Lights and a star.", "Turkey and candles."],
    answer: "Lights and a star.",
  },
  {
    id: "d2",
    prompt: "What is the weather like outside?",
    options: ["Snowy.", "Hot and sunny."],
    answer: "Snowy.",
  },
  {
    id: "d3",
    prompt: "What is on the table?",
    options: ["Turkey, gingerbread, and candles.", "A sleigh and a wishlist."],
    answer: "Turkey, gingerbread, and candles.",
  },
  {
    id: "d4",
    prompt: "Does Mia like cold weather?",
    options: ["No, she doesn't.", "Yes, she does."],
    answer: "No, she doesn't.",
  },
  {
    id: "d5",
    prompt: "What does Leo like?",
    options: ["A cozy room.", "Cold weather."],
    answer: "A cozy room.",
  },
] as const;
