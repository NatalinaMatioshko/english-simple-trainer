import { useState, type Dispatch, type SetStateAction } from "react";
import { HomeworkSubmit } from "../components/HomeworkSubmit";
import { CheckBar } from "../components/lesson38/L38Ui";
import { gapInputClass } from "../components/lesson31/gapInputClass";
import {
  AUDIO_SUG,
  suggestionLines,
  suggestionTranscript,
} from "../content/lessons/lesson-63/suggestions";
import { LineOrderSection } from "../features/lessons/customs/LineOrderSection";
import { NativeAudioSection } from "../features/lessons/customs/NativeAudioSection";
import { matchesAnyAnswer } from "../utils/text";
import "../features/lessons/lessonWorkspace.css";
import "../styles/lesson22.css";
import "../styles/lesson25.css";

/**
 * Check and reflect 9 · Roadmap A1 Student's Book.
 * Answers from Studifor:
 * https://studifor.com/books/roadmap-a1-students-book/check-and-reflect-9
 * Exercise 6a item 2 on Studifor drops "you"; the word chips include it,
 * so the accepted question is "Why don't you eat your salad?"
 */

type Gap = {
  id: string;
  answers: readonly string[];
  width?: string;
};

const PREP_BOX = [
  "above",
  "at",
  "behind",
  "below",
  "between",
  "in",
  "in front of",
  "next to",
  "on",
] as const;

const prepositions: {
  id: string;
  cue: string;
  before: string;
  after: string;
  answers: readonly string[];
}[] = [
  {
    id: "p2",
    cue: "2 The ball and the table",
    before: "It's",
    after: "the table.",
    answers: ["above"],
  },
  {
    id: "p3",
    cue: "3 The ball and the door",
    before: "It's",
    after: "the door.",
    answers: ["behind"],
  },
  {
    id: "p4",
    cue: "4 The man and the bus stop",
    before: "He's",
    after: "the bus stop.",
    answers: ["at"],
  },
  {
    id: "p5",
    cue: "5 The ball and the window",
    before: "It's",
    after: "the window.",
    answers: ["below"],
  },
  {
    id: "p6",
    cue: "6 The man and the TV",
    before: "He's",
    after: "the TV.",
    answers: ["in front of"],
  },
  {
    id: "p7",
    cue: "7 The man and the window",
    before: "He's",
    after: "the window.",
    answers: ["next to"],
  },
  {
    id: "p8",
    cue: "8 The ball and the tables",
    before: "It's",
    after: "the tables.",
    answers: ["between"],
  },
  {
    id: "p9",
    cue: "9 The spoon and the cup",
    before: "It's",
    after: "the cup.",
    answers: ["in"],
  },
];

const pronouns: {
  id: string;
  before: string;
  after: string;
  answers: readonly string[];
}[] = [
  {
    id: "n1",
    before: "1 My grandfather is 82. I speak to",
    after: "on the telephone every day.",
    answers: ["him"],
  },
  {
    id: "n2",
    before: "2 My mum is great. I visit",
    after: "all the time!",
    answers: ["her"],
  },
  {
    id: "n3",
    before: "3 Two of my good friends are Irina and Davide. I see",
    after: "every weekend.",
    answers: ["them"],
  },
  {
    id: "n4",
    before: "4 I didn't like a girl at school. She didn't talk to",
    after: ".",
    answers: ["me"],
  },
  {
    id: "n5",
    before: "5 At school, we didn't like Mr Clarkson. He gave",
    after: "difficult homework.",
    answers: ["us"],
  },
  {
    id: "n6",
    before: "6 This is a photo of my dog. Do you like",
    after: "?",
    answers: ["it"],
  },
];

const collocations: {
  id: string;
  before: string;
  after: string;
  answers: readonly string[];
}[] = [
  {
    id: "c1",
    before: "1 I often",
    after: "music on the bus.",
    answers: ["listen to"],
  },
  {
    id: "c2",
    before: "2 I usually",
    after: "a book in the evening.",
    answers: ["read"],
  },
  {
    id: "c3",
    before: "3 I",
    after: "exercise in the morning.",
    answers: ["do"],
  },
  {
    id: "c4",
    before: "4 I",
    after: "a good film last night.",
    answers: ["watched"],
  },
  {
    id: "c5",
    before: "5 I often",
    after: "the internet on the train.",
    answers: ["use"],
  },
  {
    id: "c6",
    before: "6 I",
    after: "video games every day.",
    answers: ["play"],
  },
];

const trueForYou = [
  "I often listen to music on the bus.",
  "I usually read a book in the evening.",
  "I do exercise in the morning.",
  "I watched a good film last night.",
  "I often use the internet on the train.",
  "I play video games every day.",
] as const;

type LikePart = { kind: "text"; text: string } | ({ kind: "gap" } & Gap);

const likeIng: { id: string; hint: string; parts: LikePart[] }[] = [
  {
    id: "l2",
    hint: "(hate / do)",
    parts: [
      { kind: "text", text: "2 I" },
      { kind: "gap", id: "l2", answers: ["hate doing"], width: "11rem" },
      { kind: "text", text: "exercise on Sundays." },
    ],
  },
  {
    id: "l3",
    hint: "(enjoy / watch)",
    parts: [
      { kind: "text", text: "3 What sports" },
      { kind: "gap", id: "l3a", answers: ["do"], width: "4.5rem" },
      { kind: "text", text: "you" },
      {
        kind: "gap",
        id: "l3b",
        answers: ["enjoy watching"],
        width: "11rem",
      },
      { kind: "text", text: "?" },
    ],
  },
  {
    id: "l4",
    hint: "(love / listen to)",
    parts: [
      { kind: "text", text: "4 Jason" },
      {
        kind: "gap",
        id: "l4",
        answers: ["loves listening to"],
        width: "12rem",
      },
      { kind: "text", text: "music." },
    ],
  },
  {
    id: "l5",
    hint: "(not enjoy / work)",
    parts: [
      { kind: "text", text: "5 Sally" },
      {
        kind: "gap",
        id: "l5",
        answers: [
          "doesn't enjoy working",
          "does not enjoy working",
          "doesnt enjoy working",
        ],
        width: "14rem",
      },
      { kind: "text", text: "at the weekend." },
    ],
  },
  {
    id: "l6",
    hint: "(like / listen to)",
    parts: [
      { kind: "text", text: "6 What radio programmes" },
      { kind: "gap", id: "l6a", answers: ["do"], width: "4.5rem" },
      { kind: "text", text: "you" },
      {
        kind: "gap",
        id: "l6b",
        answers: ["like listening to"],
        width: "12rem",
      },
      { kind: "text", text: "?" },
    ],
  },
  {
    id: "l7",
    hint: "(not like / get up)",
    parts: [
      { kind: "text", text: "7 My children" },
      {
        kind: "gap",
        id: "l7",
        answers: [
          "don't like getting up",
          "do not like getting up",
          "dont like getting up",
        ],
        width: "14rem",
      },
      { kind: "text", text: "early for school." },
    ],
  },
];

const studyVerbs: {
  id: string;
  before: string;
  after: string;
  answers: readonly string[];
}[] = [
  {
    id: "s2",
    before: "2 You look happy. Did you",
    after: "the exam?",
    answers: ["pass"],
  },
  {
    id: "s3",
    before: "3 This exam is really difficult. A lot of students",
    after: "it.",
    answers: ["fail"],
  },
  {
    id: "s4",
    before: "4 Please",
    after: "the homework for tomorrow.",
    answers: ["do"],
  },
  {
    id: "s5",
    before: "5 You can",
    after: "a dictionary for difficult words.",
    answers: ["use"],
  },
  {
    id: "s6",
    before: "6 We always",
    after: "the library on Friday.",
    answers: ["go to"],
  },
  {
    id: "s7",
    before: "7 Sorry, I don't",
    after: "the answer to Question 6.",
    answers: ["know"],
  },
  {
    id: "s8",
    before: "8 The teacher",
    after: "jobs on the board yesterday.",
    answers: ["wrote"],
  },
];

const wordOrder: {
  id: string;
  chips: string;
  answers: readonly string[];
}[] = [
  {
    id: "w1",
    chips: "you / are / hungry / Why / ?",
    answers: ["Why are you hungry?"],
  },
  {
    id: "w2",
    chips: "eat / Why / salad / you / don't / your / ?",
    answers: [
      "Why don't you eat your salad?",
      "Why dont you eat your salad?",
    ],
  },
  {
    id: "w3",
    chips: "doesn't / the / Leo / answer / Why / know / ?",
    answers: [
      "Why doesn't Leo know the answer?",
      "Why doesnt Leo know the answer?",
    ],
  },
  {
    id: "w4",
    chips: "week / last / Why / you / go / didn't / to work / ?",
    answers: [
      "Why didn't you go to work last week?",
      "Why didnt you go to work last week?",
    ],
  },
  {
    id: "w5",
    chips: "late / morning / was / this / Why / Sam / ?",
    answers: ["Why was Sam late this morning?"],
  },
  {
    id: "w6",
    chips: "can / Sara / Why / Portuguese / speak / ?",
    answers: ["Why can Sara speak Portuguese?"],
  },
  {
    id: "w7",
    chips: "new / have / a / teacher / Why / got / we / ?",
    answers: ["Why have we got a new teacher?"],
  },
];

const becauseAnswers = [
  { letter: "a", text: "Because she studied it in Brazil." },
  { letter: "b", text: "Because he wasn't in the lesson yesterday." },
  { letter: "c", text: "Because I don't like it." },
  { letter: "d", text: "Because I was in Spain." },
  { letter: "e", text: "Because Mrs Lewis is on holiday." },
  { letter: "f", text: "Because his train was late." },
  { letter: "g", text: "Because I didn't have breakfast." },
] as const;

const becauseMatch: { id: string; question: string; answers: readonly string[] }[] =
  [
    { id: "b1", question: "1 Why are you hungry?", answers: ["g"] },
    { id: "b2", question: "2 Why don't you eat your salad?", answers: ["c"] },
    {
      id: "b3",
      question: "3 Why doesn't Leo know the answer?",
      answers: ["b"],
    },
    {
      id: "b4",
      question: "4 Why didn't you go to work last week?",
      answers: ["d"],
    },
    {
      id: "b5",
      question: "5 Why was Sam late this morning?",
      answers: ["f"],
    },
    {
      id: "b6",
      question: "6 Why can Sara speak Portuguese?",
      answers: ["a"],
    },
    {
      id: "b7",
      question: "7 Why have we got a new teacher?",
      answers: ["e"],
    },
  ];

const reflectSkills = [
  "I can talk about the people in a photo.",
  "I can ask and answer about things you and I like to do.",
  "I can ask and answer about study habits.",
  "I can make and respond to suggestions.",
] as const;

function scoreItems(
  items: readonly { id: string; answers: readonly string[] }[],
  values: Record<string, string>,
) {
  return items.filter((item) =>
    matchesAnyAnswer(values[item.id] ?? "", item.answers),
  ).length;
}

function likeGaps(): Gap[] {
  return likeIng.flatMap((item) =>
    item.parts.filter((part): part is LikePart & Gap => part.kind === "gap"),
  );
}

/** Check and reflect 9, plus Audio 9.18 and the Olivia and Dylan order task. */
export default function HW64() {
  const [prep, setPrep] = useState<Record<string, string>>({});
  const [prepChecked, setPrepChecked] = useState(false);
  const [pron, setPron] = useState<Record<string, string>>({});
  const [pronChecked, setPronChecked] = useState(false);
  const [colo, setColo] = useState<Record<string, string>>({});
  const [coloChecked, setColoChecked] = useState(false);
  const [trueForMe, setTrueForMe] = useState<string[]>([]);
  const [like, setLike] = useState<Record<string, string>>({});
  const [likeChecked, setLikeChecked] = useState(false);
  const [study, setStudy] = useState<Record<string, string>>({});
  const [studyChecked, setStudyChecked] = useState(false);
  const [order, setOrder] = useState<Record<string, string>>({});
  const [orderChecked, setOrderChecked] = useState(false);
  const [match, setMatch] = useState<Record<string, string>>({});
  const [matchChecked, setMatchChecked] = useState(false);
  const [reflect, setReflect] = useState<Record<string, string>>({});

  const likeItems = likeGaps();
  const prepScore = scoreItems(prepositions, prep);
  const pronScore = scoreItems(pronouns, pron);
  const coloScore = scoreItems(collocations, colo);
  const likeScore = scoreItems(likeItems, like);
  const studyScore = scoreItems(studyVerbs, study);
  const orderScore = scoreItems(wordOrder, order);
  const matchScore = scoreItems(becauseMatch, match);

  const writing = [
    "3b True for me",
    ...trueForYou.map((line) => {
      const mark = trueForMe.includes(line) ? "[x]" : "[ ]";
      return `${mark} ${line}`;
    }),
    "",
    "Reflect 1–5",
    ...reflectSkills.map(
      (skill) => `${skill} ${reflect[skill] ? reflect[skill] : "—"}`,
    ),
  ].join("\n");

  const setGap = (
    setter: Dispatch<SetStateAction<Record<string, string>>>,
    clearChecked: () => void,
    id: string,
    value: string,
  ) => {
    clearChecked();
    setter((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="page-shell lesson-page">
      <header className="page-hero panel">
        <p className="page-kicker">HW64</p>
        <h1>Check and reflect</h1>
        <p className="page-subtitle">
          Roadmap A1 · Check and reflect 9, then Audio 9.18 and the conversation order.
        </p>
      </header>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>1 · Prepositions</h2>
        <p>
          Look at the place in words (the pictures are in the book). Complete
          with: {PREP_BOX.join(", ")}.
        </p>
        <p>1 The ball and the table. It's on the table.</p>
        <ul className="lw-gap-list" style={{ listStyle: "none", paddingLeft: 0, display: "grid", gap: "0.65rem" }}>
          {prepositions.map((item) => {
            const value = prep[item.id] ?? "";
            const ok = matchesAnyAnswer(value, item.answers);
            return (
              <li key={item.id}>
                <span className="page-kicker">{item.cue}</span>
                <div>
                  {item.before}{" "}
                  <input
                    className={gapInputClass(prepChecked, value, ok)}
                    value={value}
                    onChange={(e) =>
                      setGap(setPrep, () => setPrepChecked(false), item.id, e.target.value)
                    }
                    aria-label={item.cue}
                    style={{ width: "9rem" }}
                  />{" "}
                  {item.after}
                </div>
              </li>
            );
          })}
        </ul>
        <CheckBar
          checked={prepChecked}
          score={prepScore}
          total={prepositions.length}
          onCheck={() => setPrepChecked(true)}
          onReset={() => {
            setPrep({});
            setPrepChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>2 · her, him, it, me, them, us</h2>
        <ul className="lw-gap-list" style={{ listStyle: "none", paddingLeft: 0, display: "grid", gap: "0.65rem" }}>
          {pronouns.map((item) => {
            const value = pron[item.id] ?? "";
            const ok = matchesAnyAnswer(value, item.answers);
            return (
              <li key={item.id}>
                {item.before}{" "}
                <input
                  className={gapInputClass(pronChecked, value, ok)}
                  value={value}
                  onChange={(e) =>
                    setGap(setPron, () => setPronChecked(false), item.id, e.target.value)
                  }
                  aria-label={item.before}
                  style={{ width: "5.5rem" }}
                />{" "}
                {item.after}
              </li>
            );
          })}
        </ul>
        <CheckBar
          checked={pronChecked}
          score={pronScore}
          total={pronouns.length}
          onCheck={() => setPronChecked(true)}
          onReset={() => {
            setPron({});
            setPronChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>3a · do, listen to, play, read, use, watch</h2>
        <p>Write the correct form.</p>
        <ul className="lw-gap-list" style={{ listStyle: "none", paddingLeft: 0, display: "grid", gap: "0.65rem" }}>
          {collocations.map((item) => {
            const value = colo[item.id] ?? "";
            const ok = matchesAnyAnswer(value, item.answers);
            return (
              <li key={item.id}>
                {item.before}{" "}
                <input
                  className={gapInputClass(coloChecked, value, ok)}
                  value={value}
                  onChange={(e) =>
                    setGap(setColo, () => setColoChecked(false), item.id, e.target.value)
                  }
                  aria-label={item.before}
                  style={{ width: "8rem" }}
                />{" "}
                {item.after}
              </li>
            );
          })}
        </ul>
        <CheckBar
          checked={coloChecked}
          score={coloScore}
          total={collocations.length}
          onCheck={() => setColoChecked(true)}
          onReset={() => {
            setColo({});
            setColoChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>3b · True for you</h2>
        <p>Tick the sentences that are true for you. Then tell your teacher.</p>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {trueForYou.map((line) => (
            <li key={line} style={{ marginBottom: "0.4rem" }}>
              <label>
                <input
                  type="checkbox"
                  checked={trueForMe.includes(line)}
                  onChange={() =>
                    setTrueForMe((prev) =>
                      prev.includes(line)
                        ? prev.filter((item) => item !== line)
                        : [...prev, line],
                    )
                  }
                />{" "}
                {line}
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>4 · love / hate / enjoy / like + -ing</h2>
        <p>1 I love reading books at the weekend.</p>
        <ul className="lw-gap-list" style={{ listStyle: "none", paddingLeft: 0, display: "grid", gap: "0.65rem" }}>
          {likeIng.map((item) => (
            <li key={item.id}>
              {item.parts.map((part, index) => {
                if (part.kind === "text") {
                  return (
                    <span key={`${item.id}-t-${index}`}> {part.text} </span>
                  );
                }
                const value = like[part.id] ?? "";
                const ok = matchesAnyAnswer(value, part.answers);
                return (
                  <input
                    key={part.id}
                    className={gapInputClass(likeChecked, value, ok)}
                    value={value}
                    onChange={(e) =>
                      setGap(setLike, () => setLikeChecked(false), part.id, e.target.value)
                    }
                    aria-label={item.hint}
                    style={{ width: part.width ?? "10rem" }}
                  />
                );
              })}{" "}
              <span className="page-kicker">{item.hint}</span>
            </li>
          ))}
        </ul>
        <CheckBar
          checked={likeChecked}
          score={likeScore}
          total={likeItems.length}
          onCheck={() => setLikeChecked(true)}
          onReset={() => {
            setLike({});
            setLikeChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>5 · do, fail, go to, know, pass, take, use, write</h2>
        <p>1 All the students take exams in June.</p>
        <ul className="lw-gap-list" style={{ listStyle: "none", paddingLeft: 0, display: "grid", gap: "0.65rem" }}>
          {studyVerbs.map((item) => {
            const value = study[item.id] ?? "";
            const ok = matchesAnyAnswer(value, item.answers);
            return (
              <li key={item.id}>
                {item.before}{" "}
                <input
                  className={gapInputClass(studyChecked, value, ok)}
                  value={value}
                  onChange={(e) =>
                    setGap(setStudy, () => setStudyChecked(false), item.id, e.target.value)
                  }
                  aria-label={item.before}
                  style={{ width: "7rem" }}
                />{" "}
                {item.after}
              </li>
            );
          })}
        </ul>
        <CheckBar
          checked={studyChecked}
          score={studyScore}
          total={studyVerbs.length}
          onCheck={() => setStudyChecked(true)}
          onReset={() => {
            setStudy({});
            setStudyChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>6a · Put the words in order</h2>
        <ul className="lw-gap-list" style={{ listStyle: "none", paddingLeft: 0, display: "grid", gap: "0.65rem" }}>
          {wordOrder.map((item, index) => {
            const value = order[item.id] ?? "";
            const ok = matchesAnyAnswer(value, item.answers);
            return (
              <li key={item.id}>
                <div>
                  {index + 1} {item.chips}
                </div>
                <input
                  className={gapInputClass(orderChecked, value, ok)}
                  value={value}
                  onChange={(e) =>
                    setGap(setOrder, () => setOrderChecked(false), item.id, e.target.value)
                  }
                  aria-label={item.chips}
                  style={{ width: "min(100%, 28rem)", marginTop: "0.3rem" }}
                />
              </li>
            );
          })}
        </ul>
        <CheckBar
          checked={orderChecked}
          score={orderScore}
          total={wordOrder.length}
          onCheck={() => setOrderChecked(true)}
          onReset={() => {
            setOrder({});
            setOrderChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>6b · Match a–g with questions 1–7</h2>
        <ul>
          {becauseAnswers.map((item) => (
            <li key={item.letter}>
              {item.letter} {item.text}
            </li>
          ))}
        </ul>
        <ul className="lw-gap-list" style={{ listStyle: "none", paddingLeft: 0, display: "grid", gap: "0.65rem" }}>
          {becauseMatch.map((item) => {
            const value = match[item.id] ?? "";
            const ok = matchesAnyAnswer(value, item.answers);
            return (
              <li key={item.id}>
                {item.question}{" "}
                <input
                  className={gapInputClass(matchChecked, value, ok)}
                  value={value}
                  onChange={(e) =>
                    setGap(setMatch, () => setMatchChecked(false), item.id, e.target.value)
                  }
                  aria-label={item.question}
                  style={{ width: "3rem" }}
                />
              </li>
            );
          })}
        </ul>
        <CheckBar
          checked={matchChecked}
          score={matchScore}
          total={becauseMatch.length}
          onCheck={() => setMatchChecked(true)}
          onReset={() => {
            setMatch({});
            setMatchChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>Reflect</h2>
        <p>
          How confident do you feel? Choose 1–5 (1 = not very confident, 5 =
          very confident). Then tell your teacher.
        </p>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {reflectSkills.map((skill) => (
            <li key={skill} style={{ marginBottom: "0.75rem" }}>
              <div>{skill}</div>
              <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.3rem" }}>
                {["1", "2", "3", "4", "5"].map((score) => (
                  <label key={score}>
                    <input
                      type="radio"
                      name={skill}
                      value={score}
                      checked={reflect[skill] === score}
                      onChange={() =>
                        setReflect((prev) => ({ ...prev, [skill]: score }))
                      }
                    />{" "}
                    {score}
                  </label>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <NativeAudioSection
        section={{
          type: "custom",
          id: "hw64-audio-18",
          kicker: "9D · Audio 9.18",
          title: "Listen and check",
          description: "Olivia і Dylan. Перевір порядок.",
          componentKey: "native-audio",
          props: {
            src: AUDIO_SUG(18),
            trackLabel: "Audio 9.18",
            title: "Olivia and Dylan",
            exercise: "3a",
            transcriptLines: [...suggestionTranscript],
          },
        }}
      />
      <LineOrderSection
        section={{
          type: "custom",
          id: "hw64-order",
          kicker: "9D · 3a",
          title: "Put the conversation in order",
          description: "Перша репліка вже стоїть. Далі натискай рядки по черзі.",
          componentKey: "line-order",
          props: {
            startId: "g",
            items: suggestionLines.map((line) => ({
              id: line.id,
              text: line.text,
              order: line.order,
            })),
          },
        }}
      />

      <HomeworkSubmit
        lessonId="64"
        writing={writing}
        quizDone
        minWritingLength={0}
        showListeningCheck={false}
        showQuizStatus={false}
        description="Позначки «true for me» і оцінки 1–5 підуть вчителю. Окремий текст писати не потрібно."
      />
    </div>
  );
}
