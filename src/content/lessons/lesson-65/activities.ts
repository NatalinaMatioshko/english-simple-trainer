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
  { id: "g6", before: "I", after: "celebrate with my family.", answers: ["usually"] },
  { id: "g7", before: "I", after: "presents to my friends.", answers: ["give"] },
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
    scramble: "usually / I / celebrate / with / my / family.",
    parts: ["I", "usually", "celebrate", "with", "my", "family."],
    answer: "I usually celebrate with my family.",
  },
  {
    scramble: "give / I / presents / to / my / friends.",
    parts: ["I", "give", "presents", "to", "my", "friends."],
    answer: "I give presents to my friends.",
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
  "Mia: Merry Christmas! How are you?",
  "Leo: Happy Holidays! I'm good, thank you. Are you with your family?",
  "Mia: Yes, we are at home. It's very snowy and cozy here. What about you?",
  "Leo: We have a tree, lights, and good food.",
  "Mia: What is on your table?",
  "Leo: There is turkey and gingerbread. There are candles too.",
  "Mia: I like gingerbread. I don't like cold weather, but I love Christmas.",
  "Leo: I usually celebrate with my family. I give presents to my friends.",
] as const;

export const dialogueQuestions = [
  {
    id: "d1",
    prompt: "Where is Mia?",
    options: ["At home.", "At school."],
    answer: "At home.",
  },
  {
    id: "d2",
    prompt: "What is the weather like at Mia's home?",
    options: ["Snowy and cozy.", "Hot and sunny."],
    answer: "Snowy and cozy.",
  },
  {
    id: "d3",
    prompt: "What is on Leo's table?",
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
    prompt: "Who does Leo give presents to?",
    options: ["His friends.", "His teacher."],
    answer: "His friends.",
  },
] as const;
