export const homeworkCovers: Record<string, string> = {
  "66": "/images/lesson66/fireworks.jpg",
  "64": "/images/lesson64/photo-a.png",
  "63": "/images/lesson63/picture-a.png",
  "61": "/images/lesson60/hobby-b.png",
  "60-study": "/images/lesson60/hobby-a.png",
  "60": "/images/lesson60/hobby-a.png",
  "59": "/images/lesson59/family-wide.png",
  "58": "/images/lesson58/photo-b.png",
  "57": "/images/lesson56/panel-a.png",
  "56": "/images/lesson56/panel-a.png",
  "55": "/images/lesson55/photo-a-bike.png",
  "54": "/images/lesson54/trains-to-heathrow.png",
  "53": "/images/lesson53/listen-a-mountain.png",
  "52": "/images/lesson52/good-day-3-party.png",
  "51": "/images/lesson51/place-g-island.png",
  "50": "/images/lesson50/req-a-dishes.png",
  "46": "/images/lesson46/chore-a-cook.png",
  "45": "/images/lesson45/erica-cycle.png",
  "44": "/images/lesson44/tea.jpg",
  "43": "/images/lesson42/travel-e-train.png",
  "42": "/images/lesson42/cover.jpg",
  "41": "/images/lesson41/cover.jpg",
  "40": "/images/lesson40/cover.jpg",
  "39": "/images/lesson38/office.jpg",
  "38": "/images/describing-people-adjectives.png",
  "37": "/images/lesson37/present-continuous.jpg",
  "36": "/images/in-the-morning.jpg",
  "35": "/images/lesson35/welcome-to-my-town.png",
  "34": "/images/lesson29/shop-scene.png",
  "33": "/images/lesson31/brighton-flat.png",
  "32": "/images/wh-questions.png",
  "31": "/images/lesson31/town-street-cl.png",
  "30": "/images/lesson30/horse.jpg",
  "29": "/images/lesson29/numbers-7-10.png",
  "28": "/images/lesson28/home-office-vocab.png",
  "27": "/images/lesson27/maria.jpg",
  "26": "/images/lesson26/mali-teacher.jpg",
  "25": "/images/lesson26/world-map.png",
  "22": "/images/lesson28/all-about-me.jpg",
  "21": "/images/character-speaking-cards.png",
  "20": "/images/describing-people-adjectives.png",
  "19": "/images/at-work.webp",
  "18": "/images/at-school.jpg",
  "17": "/images/get-up.jpg",
  "16": "/images/present-simple-harry-potter.png",
  "15": "/images/in-the-evening.jpg",
};

export function homeworkHref(
  entry: (typeof homeworkByLesson)[number],
): string {
  return "href" in entry && typeof entry.href === "string"
    ? entry.href
    : `/homework/${entry.id}`;
}

export const homeworkByLesson = [
  {
    id: "66",
    title: "Christmas and New Year plans",
    href: "/hw-66",
    tasks: [
      { type: "text", text: "Flashcards: lights, ornament, snowflake, gingerbread, mulled wine, sleigh, cozy" },
      { type: "text", text: "Flashcards: New Year's Eve, midnight, fireworks, party, goal, celebrate" },
      { type: "text", text: "Gaps: am / to / are in I'm going to and I want to (with Check)" },
      { type: "text", text: "Choose: New Year's Eve date, I like celebrating, I'm going to stay at home" },
      { type: "text", text: "UA → EN: I'm going to stay at home. I want to learn English." },
      { type: "text", text: "Write one sentence: Next year, I want to…" },
    ],
  },
  {
    id: "64",
    title: "Check and reflect",
    href: "/hw-64",
    tasks: [
      { type: "text", text: "Prepositions of place (with Check)" },
      { type: "text", text: "Object pronouns her / him / it / me / them / us (with Check)" },
      { type: "text", text: "do / listen to / play / read / use / watch, then tick what is true for you" },
      { type: "text", text: "love / hate / enjoy / like + -ing (with Check)" },
      { type: "text", text: "Study verbs: take, pass, fail, do, use, go to, know, wrote (with Check)" },
      { type: "text", text: "Why questions and because answers a–g (with Check)" },
      { type: "text", text: "Reflect: confidence 1–5" },
      { type: "text", text: "Audio 9.18, then put Olivia and Dylan in order" },
    ],
  },
  {
    id: "63",
    title: "Study habits · flashcards",
    href: "/hw-63",
    tasks: [
      { type: "text", text: "Flashcards: study-habit phrases (UA → EN)" },
      { type: "text", text: "Flashcards: suggestion phrases (UA → EN)" },
    ],
  },
  {
    id: "61",
    title: "Gym",
    href: "/hw-61",
    tasks: [
  {
        type: "text",
        text: "Self-study video: English vocabulary at the gym + flashcards",
      },
      { type: "text", text: "Flashcards: learn 10+ gym words" },
      {
        type: "text",
        text: "Present Simple gaps: + / − / ? and he/she/it (with Check)",
      },
      { type: "text", text: "Translate gym sentences UA → EN (with Check)" },
      {
        type: "text",
        text: "Write 5 sentences: I go… / I like… / I can… / She goes… / I don’t…",
      },
      {
        type: "text",
        text: "End video: gym actions (push-ups, squats, plank…) + flashcards",
      },
    ],
  },
  {
    id: "60-study",
    title: "Hobbies · самостійно",
    href: "/hw-60-study",
    tasks: [
      { type: "text", text: "Review + flashcards: hobbies / like + -ing" },
      {
        type: "text",
        text: "Check & reflect: prepositions of place (with Check)",
      },
      {
        type: "text",
        text: "Check & reflect: object pronouns (with Check)",
      },
      {
        type: "text",
        text: "Check & reflect: verb collocations + tick true for you",
      },
      {
        type: "text",
        text: "love / hate / enjoy + -ing + extra -ing gaps (with Check)",
      },
      {
        type: "text",
        text: "Make 6 sentences + free writing about hobbies",
      },
      {
        type: "text",
        text: "UA → EN (hobbies, place, pronouns) + reflect 1–5",
      },
    ],
  },
  {
    id: "60",
    title: "Hobbies",
    href: "/hw-60",
    tasks: [
      { type: "text", text: "Flashcards: hobby phrases (UA → EN)" },
      { type: "text", text: "Complete: watch / listen / play / read / do…" },
      {
        type: "text",
        text: "like / enjoy / love / hate + -ing — write 5 sentences about you",
      },
      {
        type: "text",
        text: "Mini-test: 15 questions (collocations + like + -ing), pass 11/15",
      },
      {
        type: "text",
        text: "Translate hobby sentences UA → EN (with Check)",
      },
    ],
  },
  {
    id: "59",
    title: "Family photos",
    href: "/hw-59",
    tasks: [
      { type: "text", text: "Flashcards: prepositions of place (UA → EN)" },
      { type: "text", text: "Complete: on / in / next to / in front of… (short gaps)" },
      {
        type: "text",
        text: "Translate place sentences UA → EN (with Check)",
      },
      {
        type: "text",
        text: "Mini-test: below / under / over / above (tip + gaps)",
      },
      { type: "text", text: "Subject → object flashcards" },
      {
        type: "text",
        text: "Correct your previous homework (bad-day story) — choose the right option for each highlighted mistake",
      },
      { type: "text", text: "Write about people in a photo (use him / her / them)" },
    ],
  },
  {
    id: "58",
    title: "Good places",
    href: "/hw-58",
    tasks: [
      { type: "text", text: "Flashcards: holiday activities (UA → EN)" },
      { type: "text", text: "Write the present form: had, swam, went…" },
      { type: "text", text: "Make questions: Where did you go?" },
      { type: "text", text: "Greetings: Good morning, How are you?, See you later" },
      { type: "text", text: "Write about a favourite holiday (5–7 sentences)" },
    ],
  },
  {
    id: "57",
    title: "You had a bad day",
    href: "/hw-57",
    tasks: [
      { type: "text", text: "Pictures A–L: say the sentence, then check" },
      { type: "text", text: "Flashcards: irregular verbs, then write the English pair" },
      { type: "text", text: "Write the past form: get up, go, see, buy…" },
      { type: "text", text: "Translate sentences into the past (UA → EN)" },
      { type: "text", text: "Carla: did she, or didn't she?" },
      { type: "text", text: "Translate: past sentences, a/an/the, and didn't" },
      { type: "text", text: "Write about a bad day (6–8 sentences, with didn't)" },
    ],
  },
  {
    id: "56",
    title: "You had a bad day",
    href: "/hw-56",
    tasks: [
      { type: "text", text: "Pictures A–L: say the sentence, then check" },
      { type: "text", text: "Flashcards: irregular verbs (UA → past simple)" },
      { type: "text", text: "Write the past form: get up, go, see, buy…" },
      { type: "text", text: "Complete sentences with irregular past verbs" },
      { type: "text", text: "Carla: did she, or didn't she?" },
      { type: "text", text: "Write about a bad day (6–8 sentences, with didn't)" },
    ],
  },
  {
    id: "55",
    title: "When I was young",
    href: "/hw-55",
    tasks: [
      { type: "text", text: "Flashcards: verb phrases (UA→EN)" },
      { type: "text", text: "Word map: travel / watch / live / play / talk" },
      { type: "text", text: "Sort verbs: /t/ · /d/ · /ɪd/" },
      { type: "text", text: "Past Simple: school sentences (8a)" },
      {
        type: "text",
        text: "Write: 4 childhood sentences (2 true, 2 false) + short talk (5–7 sentences)",
      },
    ],
  },
  {
    id: "54",
    title: "Buy travel tickets",
    href: "/hw-54",
    tasks: [
      { type: "text", text: "Flashcards: words for the station (UA→EN)" },
      { type: "text", text: "Read the board and complete the sentences" },
      { type: "text", text: "Complete a conversation: a ticket to Oxford" },
      { type: "text", text: "Make sentences: what time / next train / Cardiff?" },
      { type: "text", text: "Write a conversation: a ticket to Swansea (8–10 lines)" },
      {
        type: "text",
        text: "Check and reflect: compass · places · WH-questions · months · was/were · adjectives",
      },
      { type: "text", text: "Reflect 1–5: place · good days · past events · travel tickets" },
    ],
  },
  {
    id: "53",
    title: "How was it?",
    href: "/hw-53",
    tasks: [
      { type: "text", text: "Flashcards: 16 adjectives (UA→EN)" },
      { type: "text", text: "Write the opposite: The bus isn’t fast. It’s slow." },
      { type: "text", text: "Mini-dialogues: was / wasn’t / were / weren’t" },
      { type: "text", text: "Make questions: your weekend / good? → Was your weekend good?" },
      { type: "text", text: "Write about your last weekend or holiday (5–7 sentences)" },
    ],
  },
  {
    id: "52",
    title: "A good day",
    href: "/hw-52",
    tasks: [
      { type: "text", text: "Flashcards: months and ordinal numbers (UA→EN)" },
      { type: "text", text: "Choose was / wasn’t / were / weren’t" },
      { type: "text", text: "Write the dates in words: 12th March → the twelfth of March" },
      { type: "text", text: "Write about 2–3 good days (5–7 sentences)" },
    ],
  },
  {
    id: "51",
    title: "A nice place",
    href: "/hw-51",
    tasks: [
      { type: "text", text: "Flashcards: places and directions (UA→EN)" },
      { type: "text", text: "Choose the question word" },
      { type: "text", text: "Make questions for the answers" },
      { type: "text", text: "Write about a nice place (5–7 sentences)" },
    ],
  },
  {
    id: "50",
    title: "Make requests",
    href: "/hw-50",
    tasks: [
      { type: "text", text: "Chunks: request language flashcards (UA→EN)" },
      { type: "text", text: "Test: write English for each chunk" },
      { type: "text", text: "3 · Who agrees — Tom or Ana? (listen 6.17)" },
      { type: "text", text: "5a · Complete the conversations" },
    ],
  },
  {
    id: "49",
    title: "Review · Yesterday",
    href: "/hw-49",
    tasks: [
      { type: "text", text: "Flashcards: yesterday phrases (UA→EN)" },
      { type: "text", text: "Today → yesterday bridge" },
      { type: "text", text: "Write 6–8 sentences “Yesterday” (underline Past verbs)" },
      { type: "text", text: "Answer 5 past questions" },
      { type: "text", text: "Voice: My yesterday (~45s)" },
    ],
  },
  {
    id: "48",
    title: "Review · My week",
    href: "/hw-48",
    tasks: [
      { type: "text", text: "Flashcards: week chunks (UA→EN)" },
      { type: "text", text: "Do / Does question drill" },
      { type: "text", text: "Fill weekly schedule" },
      { type: "text", text: "Write 8 sentences “My week”" },
      { type: "text", text: "Write 4 questions for the teacher" },
      { type: "text", text: "Voice: My week (40–60s)" },
    ],
  },
  {
    id: "47",
    title: "Skills",
    href: "/hw-47",
    tasks: [
      {
        type: "text",
        text: "Flashcards: skills phrases (UA→EN)",
      },
      {
        type: "text",
        text: "Picture flashcards: lesson images A–L → English skill",
      },
      {
        type: "text",
        text: "can / can’t for ability (gap fill)",
      },
      {
        type: "text",
        text: "Write about things you can and can’t do",
      },
      {
        type: "text",
        text: "Questions with can for jobs",
      },
    ],
  },
  {
    id: "46",
    title: "Jobs around the house",
    href: "/hw-46",
    tasks: [
      {
        type: "text",
        text: "Flashcards: housework phrases (UA→EN)",
      },
      {
        type: "text",
        text: "Picture flashcards: lesson images A–H → English phrase",
      },
      {
        type: "text",
        text: "Poster flashcards: household chores pictures → English phrase",
      },
      {
        type: "text",
        text: "Picture test: household chores poster → English phrase",
      },
      {
        type: "text",
        text: "Complete collocations: clean / cook / feed / wash",
      },
      {
        type: "text",
        text: "go / make / do + a / the / — (note + practice)",
      },
      {
        type: "text",
        text: "Do / does / doesn’t gaps",
      },
      {
        type: "text",
        text: "Write about home jobs + Does…? questions",
      },
      {
        type: "text",
        text: "Mini survey: rate each task Легко / Нормально / Складно",
      },
    ],
  },
  {
    id: "45",
    title: "Good and bad habits",
    href: "/hw-45",
    tasks: [
      {
        type: "text",
        text: "Flashcards: time expressions (UA→EN)",
      },
      {
        type: "text",
        text: "Match pictures A–G to habit sentences",
      },
      {
        type: "text",
        text: "Complete sentences with time expressions",
      },
      {
        type: "text",
        text: "I → she transformations",
      },
      {
        type: "text",
        text: "he/she Present Simple gaps + ending sounds /s/ /z/ /ɪz/",
      },
      {
        type: "text",
        text: "Write about a friend’s good and bad habits",
      },
    ],
  },
  {
    id: "44",
    title: "Food and drink",
    href: "/hw-44",
    tasks: [
      {
        type: "text",
        text: "Flashcards: 14 food & drink words (UA→EN)",
      },
      {
        type: "text",
        text: "Frequency scale: write never → always (all five)",
      },
      {
        type: "text",
        text: "Write true-for-you sentences with frequency adverbs",
      },
      {
        type: "text",
        text: "How often…? word-order questions",
      },
      {
        type: "text",
        text: "Check and reflect: days, routine match, word order, negatives",
      },
      {
        type: "text",
        text: "Check and reflect: travel crossword + verbs, fix questions",
      },
      {
        type: "text",
        text: "Check and reflect: food unscramble / odd one out + frequency order · Reflect 1–5",
      },
    ],
  },
  {
    id: "43",
    title: "A long journey",
    href: "/hw-43",
    tasks: [
      {
        type: "text",
        text: "Travel: R4 listen & repeat · UA→EN flashcards · gaps",
      },
      {
        type: "text",
        text: "8 transport chunks + fix mistakes",
      },
      {
        type: "text",
        text: "Past Simple: regular + irregular verb flashcards",
      },
    ],
  },
  {
    id: "42",
    title: "My week",
    href: "/hw-42",
    tasks: [
      {
        type: "text",
        text: "Mini-test: Parts of the day (picture → word)",
      },
      {
        type: "text",
        text: "Write 5 sentences about your day + On Mondays gaps",
      },
      {
        type: "text",
        text: "Write 3 sentences about your week · Mari → true for you",
      },
      {
        type: "text",
        text: "Grammar on/at · word-order sentences",
      },
      {
        type: "text",
        text: "Places & directions chunks · choose correct (at work / go home…)",
      },
      {
        type: "text",
        text: "Rapid on / in / at",
      },
    ],
  },
  {
    id: "41",
    title: "Check and reflect · Unit 4",
    href: "/hw-41",
    tasks: [
      {
        type: "text",
        text: "Word map: colours · the body · age",
      },
      {
        type: "text",
        text: "Complete sentences + have got / hasn't got",
      },
      {
        type: "text",
        text: "True for you · write questions · choose alternatives",
      },
      {
        type: "text",
        text: "UK holiday dos and don'ts from photos + Reflect 1–5",
      },
      {
        type: "text",
        text: "Translate UA→EN: Present Simple · Present Continuous · articles",
      },
      {
        type: "text",
        text: "12 mixed UA→EN: days · schedule · time (leave/arrive)",
      },
    ],
  },
  {
    id: "40",
    title: "Dos and don'ts",
    href: "/hw-40",
    tasks: [
      {
        type: "text",
        text: "Flashcards: verbs · phrases · London advice (Visit… / Don't go…)",
      },
      {
        type: "text",
        text: "Test: vocabulary · imperatives · London & Rome dos and don'ts",
      },
      {
        type: "text",
        text: "Anagram: put imperative sentences in the correct word order",
      },
      {
        type: "text",
        text: "Articles check: a / an / the / — in advice and people descriptions",
      },
      {
        type: "text",
        text: "Write 4 dos and 4 don'ts for your city and send to teacher",
      },
    ],
  },
  {
    id: "39",
    title: "Have you got it?",
    href: "/hw-39",
    tasks: [
      {
        type: "text",
        text: "Build Have you got…? / Has she got…? questions",
      },
      {
        type: "text",
        text: "Write what you have got in your bag for a trip and send to teacher",
      },
    ],
  },
  {
    id: "38",
    title: "have / has got",
    href: "/hw-38",
    tasks: [
      {
        type: "text",
        text: "Translate sentences: I've got / He's got / hair, eyes, age",
      },
      {
        type: "text",
        text: "Make questions: Have you got…? Has he got…? What's her name?",
      },
      {
        type: "text",
        text: "Possessives: my / his / her / mom's / brother's / a client's hair",
      },
      {
        type: "text",
        text: "Write about you and a friend and send to teacher",
      },
    ],
  },
  {
    id: "37",
    title: "Present continuous · Test-English",
    href: "/hw-37",
    tasks: [
      {
        type: "text",
        text: "Translate UA → EN: Present Simple, Present Continuous + happy/funny/kind…",
      },
      {
        type: "text",
        text: "One Test-English block: days, adjectives, this/that, continuous, simple vs continuous",
      },
      {
        type: "text",
        text: "Write short sentences after the links and send to teacher",
      },
    ],
  },
  {
    id: "36",
    title: "Present Simple · daily verbs",
    href: "/hw-36",
    tasks: [
      {
        type: "text",
        text: "Watch ELLLO A1-04, then listening quiz + complete the sentences",
      },
      {
        type: "text",
        text: "do / don't / does + word-order questions from the video",
      },
      {
        type: "text",
        text: "Write answers about your routine; check at / to (to do) / time",
      },
      {
        type: "text",
        text: "Send results to teacher",
      },
    ],
  },
  {
    id: "35",
    title: "Check and reflect",
    href: "/hw-35",
    tasks: [
      {
        type: "text",
        text: "Task 1: places in town + there is / there are + correct the mistakes",
      },
      {
        type: "text",
        text: "Task 2: adjectives, rewrite sentences, word order + Reflect 1–5",
      },
      {
        type: "text",
        text: "Send results to teacher",
      },
    ],
  },
  {
    id: "34",
    title: "It's expensive!",
    href: "/hw-34",
    tasks: [
      {
        type: "text",
        text: "Task 1: word order + questions about your town + prepare 3 towns",
      },
      {
        type: "text",
        text: "Task 2: check — WH-questions + Present continuous",
      },
      {
        type: "text",
        text: "Send results to teacher",
      },
    ],
  },
  {
    id: "33",
    title: "Is there wifi?",
    href: "/hw-33",
    tasks: [
      {
        type: "text",
        text: "Task 1: Is there / Are there — There is / There are",
      },
      {
        type: "text",
        text: "Task 2: Brighton flat — answer questions + a / an",
      },
      {
        type: "text",
        text: "Send results to teacher",
      },
    ],
  },
  {
    id: "32",
    title: "WH-questions · was / were",
    href: "/hw-32",
    tasks: [
      {
        type: "text",
        text: "Task 1: WH-questions — be/do/does + match answer to question",
      },
      {
        type: "text",
        text: "Task 2: was/were — choose + put words in order",
      },
      {
        type: "text",
        text: "Send results to teacher",
      },
    ],
  },
  {
    id: "31",
    title: "Town & home",
    href: "/hw-31",
    tasks: [
      {
        type: "text",
        text: "Crossword: places · home · adjectives from Lesson 31",
      },
      {
        type: "text",
        text: "Drag match: English → Ukrainian (3 rounds) + sound on drop",
      },
      {
        type: "text",
        text: "Send crossword + match results to teacher",
      },
    ],
  },
  {
    id: "30",
    title: "Check & Reflect practice",
    href: "/hw-30",
    tasks: [
      {
        type: "text",
        text: "Flashcards: phrases with go (go to work / school / bed / shopping…)",
      },
      {
        type: "text",
        text: "Topic stations: All topics · Lessons 1–29 (speak + mini quiz)",
      },
      {
        type: "text",
        text: "Quick correction: Common A1 mistakes (Lesson 30 · exercise 7)",
      },
      {
        type: "text",
        text: "Reflect: How confident are you? (1–5) — окрема форма вчителю",
      },
      {
        type: "text",
        text: "Optional: A1 Level Test → /a1-level-test",
      },
    ],
  },
  {
    id: "29",
    title: "Numbers",
    href: "/hw-29",
    tasks: [
      {
        type: "text",
        text: "Match: numbers 1–10 (картинки → one…ten)",
      },
      {
        type: "text",
        text: "Shop dialogue: Complete the conversation (Rosa / Assistant)",
      },
      {
        type: "text",
        text: "Quiz: numbers · teen/ty & profiles · grammar · WH words (Who…Whom)",
      },
      {
        type: "text",
        text: "Writing: 3 people — age, from, job",
      },
      {
        type: "text",
        text: "Check & Reflect: family · 's · possessives · objects · this/that · numbers · questions",
      },
    ],
  },
  {
    id: "28",
    title: "Everyday things",
    href: "/hw-28",
    tasks: [
      {
        type: "text",
        text: "Flashcards: objects a–l · office · this/that/these/those",
      },
      {
        type: "text",
        text: "Quiz / Test: Vocabulary · Listening (Max & Carla) · Grammar",
      },
      {
        type: "text",
        text: "Writing: 6–8 sentences about things in your room",
      },
    ],
  },
  {
    id: "27",
    title: "About you & your family",
    href: "/hw-27",
    tasks: [
      {
        type: "text",
        text: "Writing: 6–10 sentences about you and your family",
      },
      {
        type: "text",
        text: "Listening: My family — Exercise 1 only (test-english)",
      },
      {
        type: "text",
        text: "Flashcards: Lessons 25–26–27 (countries, jobs, family)",
      },
      {
        type: "text",
        text: "Test: Lessons 25–26–27 checkpoint",
      },
    ],
  },
  {
    id: "26",
    title: "Jobs",
    href: "/hw-26",
    tasks: [
      { type: "text", text: "Transform drill — be: he/she/it" },
      { type: "text", text: "Three drills: substitution, Q–A, correction" },
      { type: "text", text: "Listening R8: Patrick — listen and complete" },
      {
        type: "text",
        text: "Online: Countries and nationalities (test-english vocabulary)",
      },
      {
        type: "text",
        text: "Online: this / that / these / those (test-english grammar)",
      },
      {
        type: "text",
        text: "Online: Write a personal profile (test-english writing)",
      },
    ],
  },
  {
    id: "25",
    title: "Hello! Countries & Nationalities",
    href: "/hw-25",
    tasks: [
      { type: "text", text: "Grammar practice: Complete with the correct form of be" },
      { type: "text", text: "Grammar practice: Fill in 're · are · aren't" },
      { type: "text", text: "Reading: Me and my friends — True or False?" },
      { type: "text", text: "Check & Reflect: sentence ordering, be forms, correct sentences, nationalities, alternatives, fill-in text" },
    ],
  },
  {
    id: "22",
    title: "Present Simple Review + About Me",
    tasks: [
      {
        type: "link",
        label: "Завдання 1–2–3",
        description:
          "Відкрий посилання на Test-English і виконай завдання 1, 2 і 3 про can / can't.",
        href: "https://test-english.com/grammar-points/a1/can-cant/",
      },
      {
        type: "link",
        label: "Завдання 4",
        description:
          "Відкрий посилання і виконай завдання 4: Present Simple, форми to be.",
        href: "https://test-english.com/grammar-points/a1/present-simple-forms-of-to-be/4/",
      },
      {
        type: "link",
        label: "Читання і вправи під ним",
        description:
          "Прочитай текст Guess who? і виконай усі вправи під текстом.",
        href: "https://test-english.com/reading/a1/guess-who-a1-english-reading-test/",
      },
      {
        type: "link",
        label: "Writing about my family",
        description:
          "Відкрий сторінку writing і напиши короткий текст про свою сім'ю за інструкцією на сайті.",
        href: "https://test-english.com/writing/a1/writing-about-my-family/",
      },
    ],
  },
  {
    id: "21",
    title: "Can + Third Person Review",
    tasks: [
      {
        type: "link",
        label: "Test-English — How often do you…? (A1 Listening)",
        href: "https://test-english.com/listening/a1/how-often-do-you-a1-english-listening-test/",
      },
      {
        type: "text",
        text: "Write 8 sentences about a family member using he / she + works, lives, likes, has, goes…",
      },
      {
        type: "text",
        text: "Write 4 questions with Does…? and 4 negative sentences with doesn't.",
      },
      {
        type: "text",
        text: "Write 5 sentences with can and 5 with can't about your real abilities.",
      },
      {
        type: "text",
        text: "Write 3 polite requests: Can you…?",
      },
      {
        type: "text",
        text: "Send a voice message: 5 facts about your brother/sister + compare your routine with theirs.",
      },
    ],
  },
  {
    id: "20",
    title: "He / She / It + Present Simple",
    tasks: [
      {
        type: "text",
        text: "Write 8 sentences about one person (he or she) using -s / -es / -ies forms: works, watches, studies, has…",
      },
      {
        type: "text",
        text: "Write 4 questions with Does he/she…? and short answers.",
      },
      {
        type: "text",
        text: "Write 4 negative sentences with doesn't + base verb.",
      },
      {
        type: "text",
        text: "Describe your mother's or father's daily routine in 6–8 sentences.",
      },
      {
        type: "text",
        text: "Send a short voice message describing a friend or family member (5–7 sentences).",
      },
    ],
  },
  {
    id: "19",
    title: "Do expressions + in / on / at practice",
    tasks: [
      {
        type: "link",
        label: "Test-English — Prepositions of time (page 3)",
        href: "https://test-english.com/grammar-points/a1/at-in-on-prepositions-time/3/",
      },
      {
        type: "link",
        label: "Test-English — Prepositions of place (page 2)",
        href: "https://test-english.com/grammar-points/a1/at-in-on-prepositions-of-place/2/",
      },
      {
        type: "link",
        label: "Test-English — Prepositions of place (page 3)",
        href: "https://test-english.com/grammar-points/a1/at-in-on-prepositions-of-place/3/",
      },
      {
        type: "text",
        text: "Write 6 sentences about your real day using at / in / on, for example: at 7 o’clock, in the morning, on Monday.",
      },
      {
        type: "text",
        text: "Write 6 short collocations: 3 with do and 3 with make, then make your own 2 sentences with them.",
      },
      {
        type: "text",
        text: "Send a short voice message about your routine and use at least 3 prepositions and 2 phrases with do or make.",
      },
    ],
  },
  {
    id: "18",
    title: "in / on / at / to",
    tasks: [
      {
        type: "text",
        text: "Write 6 sentences about your real routine using in / on / at / to.",
      },
      {
        type: "text",
        text: "Make 4 short questions with time and place expressions, for example: What time do you wake up? / Are you at home in the evening?",
      },
      {
        type: "text",
        text: "Send a short voice message about your day and use at least 5 target phrases, for example: at 7 o’clock, on Monday, in the morning, at work, to the gym.",
      },
    ],
  },
  {
    id: "17",
    title: "Present Simple + Speaking Video",
    tasks: [
      { type: "text", text: "Writing — 'My Daily Routine'" },
      { type: "text", text: "Reading test on test-english.com" },
      {
        type: "text",
        text: "Quiz in the app: complete Lesson17Quiz until Correct",
      },
    ],
  },
  {
    id: "16",
    title: "Present Simple Practice",
    tasks: [
      {
        type: "text",
        text: "Write 5 do/does questions about your routine.",
      },
      {
        type: "text",
        text: "Give short answers to each question.",
      },
      {
        type: "text",
        text: "Make 3 questions about your family or friends.",
      },
    ],
  },
  {
    id: "15",
    title: "Present Simple + Adverbs of frequency",
    tasks: [
      {
        type: "text",
        text: "Write 5 sentences about your routine using always / usually / often / sometimes / never.",
      },
      {
        type: "text",
        text: "Record yourself answering 5 How often... questions.",
      },
      {
        type: "text",
        text: "Make a mini routine about morning, work/school, evening, and bedtime.",
      },
    ],
  },
];
