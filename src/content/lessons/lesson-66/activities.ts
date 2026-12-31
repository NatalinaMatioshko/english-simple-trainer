/** Lesson 66 · Christmas and New Year plans. One student + one teacher. Photos: Pexels. */

const IMG = (file: string) =>
  `${import.meta.env.BASE_URL}images/lesson66/${file}`;

const FLASH = (file: string) =>
  `${import.meta.env.BASE_URL}images/lesson66/flashcards/${file}`;

export function flashCard(card: {
  file: string;
  alt: string;
  back: string;
  uk: string;
}) {
  return {
    src: FLASH(card.file),
    alt: card.alt,
    back: card.back,
    uk: card.uk,
    speak: card.back,
  };
}

/** Original vocabulary sheets. Labels are on the pictures. */
export const christmasPosters = [
  {
    id: "poster-amberly",
    src: IMG("poster-amberly.jpg"),
    alt: "Christmas vocabulary poster with photos: Christmas tree, bauble, tinsel, fairy lights, wreath, mistletoe, holly, stocking, Christmas cracker, paper crown, mince pie, Christmas pudding, roast turkey, Brussels sprouts, Christmas card, wrapping paper, Father Christmas, sleigh, reindeer, snowman",
    caption: "Christmas photos",
  },
  {
    id: "poster-cartoon",
    src: IMG("poster-cartoon.png"),
    alt: "Christmas picture grid: reindeer, candle, gingerbread man, elf, present, tree, snowman, Santa Claus, stocking, star ornament, holly, winter hat, candy cane, ornament, Santa's hat, snowflake, mitten, Christmas lights, wreath, bell, snow globe, bow, gingerbread house, sleigh, scarf",
    caption: "Christmas pictures",
  },
  {
    id: "poster-pink",
    src: IMG("poster-pink.png"),
    alt: "Pink Christmas vocabulary poster: Santa Claus, Christmas tree, wreath, cross, stocking, reindeer, nativity scene, bauble, snow globe, snowman, sleigh, ornaments, fireplace, star, candy cane, garland, bell, tinsel, cracker, candle, fairy lights, gift box, wrapping paper, ribbon bow",
    caption: "More Christmas pictures",
  },
] as const;

/** Photo cards cropped from the Amberly Christmas vocabulary sheet. */
export const amberlyFlashcards = [
  { file: "amberly-christmas-tree.png", alt: "A decorated Christmas tree", back: "Christmas tree", uk: "різдвяна ялинка" },
  { file: "amberly-bauble.png", alt: "A red Christmas bauble", back: "bauble", uk: "ялинкова кулька" },
  { file: "amberly-tinsel.png", alt: "Red and gold tinsel", back: "tinsel", uk: "мішура" },
  { file: "amberly-fairy-lights.png", alt: "Warm fairy lights", back: "fairy lights", uk: "гірлянда з вогників" },
  { file: "amberly-wreath.png", alt: "A Christmas wreath with a red bow", back: "wreath", uk: "вінок" },
  { file: "amberly-mistletoe.png", alt: "Mistletoe with a red bow", back: "mistletoe", uk: "омела" },
  { file: "amberly-holly.png", alt: "Holly leaves and red berries", back: "holly", uk: "падуб" },
  { file: "amberly-stocking.png", alt: "A red Christmas stocking", back: "stocking", uk: "різдвяна панчоха" },
  { file: "amberly-christmas-cracker.png", alt: "A red Christmas cracker", back: "Christmas cracker", uk: "різдвяна хлопавка" },
  { file: "amberly-paper-crown.png", alt: "A paper crown", back: "paper crown", uk: "паперова корона" },
  { file: "amberly-mince-pie.png", alt: "A mince pie", back: "mince pie", uk: "пиріжок із сухофруктами" },
  { file: "amberly-christmas-pudding.png", alt: "Christmas pudding with holly", back: "Christmas pudding", uk: "різдвяний пудинг" },
  { file: "amberly-roast-turkey.png", alt: "A roast turkey", back: "roast turkey", uk: "запечена індичка" },
  { file: "amberly-brussels-sprouts.png", alt: "A bowl of Brussels sprouts", back: "Brussels sprouts", uk: "брюссельська капуста" },
  { file: "amberly-christmas-card.png", alt: "A Christmas card", back: "Christmas card", uk: "різдвяна листівка" },
  { file: "amberly-wrapping-paper.png", alt: "Rolls of wrapping paper", back: "wrapping paper", uk: "пакувальний папір" },
  { file: "amberly-father-christmas.png", alt: "Father Christmas waving", back: "Father Christmas", uk: "Санта-Клаус" },
  { file: "amberly-sleigh.png", alt: "A red sleigh", back: "sleigh", uk: "сани" },
  { file: "amberly-reindeer.png", alt: "A reindeer", back: "reindeer", uk: "олень" },
  { file: "amberly-snowman.png", alt: "A snowman", back: "snowman", uk: "сніговик" },
] as const;

/** Cartoon cards cropped from the 5×5 Christmas picture grid. */
export const cartoonFlashcards = [
  { file: "cartoon-reindeer.png", alt: "A cartoon reindeer face", back: "reindeer", uk: "олень" },
  { file: "cartoon-candle.png", alt: "A cartoon candle", back: "candle", uk: "свічка" },
  { file: "cartoon-gingerbread-man.png", alt: "A gingerbread man", back: "gingerbread man", uk: "імбирний чоловічок" },
  { file: "cartoon-elf.png", alt: "A Christmas elf", back: "elf", uk: "ельф" },
  { file: "cartoon-present.png", alt: "A wrapped present", back: "present", uk: "подарунок" },
  { file: "cartoon-tree.png", alt: "A cartoon Christmas tree", back: "Christmas tree", uk: "різдвяна ялинка" },
  { file: "cartoon-snowman.png", alt: "A cartoon snowman", back: "snowman", uk: "сніговик" },
  { file: "cartoon-santa-claus.png", alt: "Santa Claus", back: "Santa Claus", uk: "Санта-Клаус" },
  { file: "cartoon-stocking.png", alt: "A cartoon stocking", back: "stocking", uk: "різдвяна панчоха" },
  { file: "cartoon-star-ornament.png", alt: "A star ornament", back: "star ornament", uk: "зірка на ялинку" },
  { file: "cartoon-holly.png", alt: "Cartoon holly", back: "holly", uk: "падуб" },
  { file: "cartoon-winter-hat.png", alt: "A winter hat", back: "winter hat", uk: "зимова шапка" },
  { file: "cartoon-candy-cane.png", alt: "A candy cane", back: "candy cane", uk: "льодяникова тростина" },
  { file: "cartoon-ornament.png", alt: "A Christmas ornament", back: "ornament", uk: "ялинкова прикраса" },
  { file: "cartoon-santas-hat.png", alt: "Santa's hat", back: "Santa's hat", uk: "шапка Санти" },
  { file: "cartoon-snowflake.png", alt: "A snowflake", back: "snowflake", uk: "сніжинка" },
  { file: "cartoon-mitten.png", alt: "A mitten", back: "mitten", uk: "рукавиця" },
  { file: "cartoon-christmas-lights.png", alt: "Christmas lights", back: "Christmas lights", uk: "різдвяні вогники" },
  { file: "cartoon-wreath.png", alt: "A cartoon wreath", back: "wreath", uk: "вінок" },
  { file: "cartoon-bell.png", alt: "A bell", back: "bell", uk: "дзвіночок" },
  { file: "cartoon-snowglobe.png", alt: "A snow globe", back: "snow globe", uk: "снігова куля" },
  { file: "cartoon-bow.png", alt: "A red bow", back: "bow", uk: "бант" },
  { file: "cartoon-gingerbread-house.png", alt: "A gingerbread house", back: "gingerbread house", uk: "імбирний будиночок" },
  { file: "cartoon-sleigh.png", alt: "A cartoon sleigh", back: "sleigh", uk: "сани" },
  { file: "cartoon-scarf.png", alt: "A scarf", back: "scarf", uk: "шарф" },
] as const;

/** Illustrated cards cropped from the pink Christmas vocabulary sheet. */
export const pinkFlashcards = [
  { file: "pink-santa-claus.png", alt: "Santa Claus with a sack", back: "Santa Claus", uk: "Санта-Клаус" },
  { file: "pink-christmas-tree.png", alt: "A Christmas tree", back: "Christmas tree", uk: "різдвяна ялинка" },
  { file: "pink-wreath.png", alt: "A Christmas wreath", back: "wreath", uk: "вінок" },
  { file: "pink-cross.png", alt: "A wooden cross with flowers", back: "cross", uk: "хрест" },
  { file: "pink-stocking.png", alt: "A Christmas stocking", back: "stocking", uk: "різдвяна панчоха" },
  { file: "pink-reindeer.png", alt: "A reindeer", back: "reindeer", uk: "олень" },
  { file: "pink-nativity-scene.png", alt: "A nativity scene", back: "nativity scene", uk: "вертеп" },
  { file: "pink-bauble.png", alt: "A Christmas bauble", back: "bauble", uk: "ялинкова кулька" },
  { file: "pink-snow-globe.png", alt: "A snow globe", back: "snow globe", uk: "снігова куля" },
  { file: "pink-snowman.png", alt: "A snowman", back: "snowman", uk: "сніговик" },
  { file: "pink-sleigh.png", alt: "A sleigh", back: "sleigh", uk: "сани" },
  { file: "pink-ornaments.png", alt: "Hanging Christmas ornaments", back: "ornaments", uk: "ялинкові прикраси" },
  { file: "pink-fireplace.png", alt: "A fireplace with stockings", back: "fireplace", uk: "камін" },
  { file: "pink-star.png", alt: "A gold star", back: "star", uk: "зірка" },
  { file: "pink-candy-cane.png", alt: "A candy cane", back: "candy cane", uk: "льодяникова тростина" },
  { file: "pink-garland.png", alt: "A Christmas garland", back: "garland", uk: "гірлянда з гілок" },
  { file: "pink-bell.png", alt: "A Christmas bell", back: "bell", uk: "дзвіночок" },
  { file: "pink-tinsel.png", alt: "Green tinsel", back: "tinsel", uk: "мішура" },
  { file: "pink-cracker.png", alt: "A Christmas cracker", back: "Christmas cracker", uk: "різдвяна хлопавка" },
  { file: "pink-candle.png", alt: "A Christmas candle", back: "candle", uk: "свічка" },
  { file: "pink-fairy-lights.png", alt: "Fairy lights", back: "fairy lights", uk: "гірлянда з вогників" },
  { file: "pink-gift-box.png", alt: "A gift box", back: "gift box", uk: "коробка з подарунком" },
  { file: "pink-wrapping-paper.png", alt: "Wrapping paper", back: "wrapping paper", uk: "пакувальний папір" },
  { file: "pink-ribbon-bow.png", alt: "A ribbon bow", back: "ribbon bow", uk: "бант" },
] as const;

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

/** All Christmas flashcards from the word list and the three picture sets. */
export const christmasFlashcardDeck = [
  ...christmasFlashcards.map((card) => ({
    front: card.front,
    alt: card.front,
    back: card.back,
    speak: card.back,
  })),
  ...amberlyFlashcards.map(flashCard),
  ...cartoonFlashcards.map(flashCard),
  ...pinkFlashcards.map(flashCard),
];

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
