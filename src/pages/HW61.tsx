import { useState } from "react";
import { HomeworkSubmit } from "../components/HomeworkSubmit";
import { CheckBar } from "../components/lesson38/L38Ui";
import { gapInputClass } from "../components/lesson31/gapInputClass";
import {
  gymPresentSimpleGaps,
  gymUaTranslate,
} from "../content/lessons/lesson-61/activities";
import {
  gymNounAdjFlashcards,
  gymVerbFlashcards,
  hw61ActionsFlashcards,
  hw61GymActionsVideoId,
  hw61GymVocabVideoId,
  hw61VideoFlashcards,
} from "../content/lessons/lesson-61/vocabulary";
import { speakEnglish } from "../utils/speech";
import { matchesAnyAnswer } from "../utils/text";
import "../styles/lesson22.css";
import "../styles/lesson25.css";

function FlipGrid({
  cards,
  flipped,
  onToggle,
}: {
  cards: readonly { front: string; back: string }[];
  flipped: number[];
  onToggle: (idx: number, speak: string) => void;
}) {
  return (
    <div className="l22-vocab-grid" style={{ marginTop: "0.65rem" }}>
      {cards.map((card, idx) => {
        const isFlipped = flipped.includes(idx);
        return (
          <button
            key={`${card.back}-${idx}`}
            type="button"
            className={`l22-vocab-card${isFlipped ? " l22-vocab-card--flipped" : ""}`}
            onClick={() => onToggle(idx, card.back)}
            aria-pressed={isFlipped}
          >
            <div className="l22-vocab-inner">
              <div className="l22-vocab-face l22-vocab-front">
                <span className="l22-vocab-label">Українською</span>
                <strong>{card.front}</strong>
              </div>
              <div className="l22-vocab-face l22-vocab-back">
                <span className="l22-vocab-label">English</span>
                <strong>{card.back}</strong>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

/** Homework for Lesson 61 — Gym. */
export default function HW61() {
  const [flipNoun, setFlipNoun] = useState<number[]>([]);
  const [flipVerb, setFlipVerb] = useState<number[]>([]);
  const [flipVideo, setFlipVideo] = useState<number[]>([]);
  const [flipActions, setFlipActions] = useState<number[]>([]);

  const toggle = (
    list: number[],
    setList: (next: number[]) => void,
    idx: number,
    speak: string,
  ) => {
    const open = list.includes(idx);
    if (!open) speakEnglish(speak);
    setList(open ? list.filter((i) => i !== idx) : [...list, idx]);
  };

  const [ps, setPs] = useState<Record<string, string>>({});
  const [psChecked, setPsChecked] = useState(false);
  const psScore = gymPresentSimpleGaps.filter((item) =>
    matchesAnyAnswer(ps[item.id] ?? "", [...item.answers]),
  ).length;

  const [ua, setUa] = useState<Record<string, string>>({});
  const [uaChecked, setUaChecked] = useState(false);
  const uaScore = gymUaTranslate.filter((item) =>
    matchesAnyAnswer(ua[item.id] ?? "", [...item.answers]),
  ).length;

  const [writing, setWriting] = useState("");

  const appendix = [
    "Present Simple",
    ...gymPresentSimpleGaps.map((item) => {
      const value = ps[item.id] ?? "";
      return `${item.before} ${value} ${item.after}`.trim();
    }),
    "",
    "UA → EN",
    ...gymUaTranslate.map((item) => {
      const value = ua[item.id] ?? "";
      return `${item.ua} → ${value}`.trim();
    }),
  ].join("\n");

  return (
    <div className="page">
      <div className="container">
        <p className="page-kicker">Homework · Lesson 61</p>
        <h1>Gym</h1>
        <p className="lead">
          Самостійно: подивись відео, вивчи слова, повтори Present Simple і
          напиши 5 речень про себе.
        </p>

        <section id="hw61-video" className="lesson22-block panel">
          <div className="lesson22-section-head">
            <p className="page-kicker">0 · Self-study video</p>
            <h2>English vocabulary at the gym</h2>
            <p className="lead">
              Подивись відео. Потім вивчи слова на картках нижче (kettlebells,
              barbell, cardio, sets, reps…).
            </p>
          </div>
          <div className="l22-video-wrap">
            <iframe
              src={`https://www.youtube.com/embed/${hw61GymVocabVideoId}`}
              title="English vocabulary at the gym"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <section id="hw61-video-words" className="lesson22-block panel">
          <div className="lesson22-section-head">
            <p className="page-kicker">0b · Words from the video</p>
            <h2>New gym vocabulary</h2>
            <p className="lead">Скажи англійською, потім перевір картку.</p>
          </div>
          <FlipGrid
            cards={hw61VideoFlashcards}
            flipped={flipVideo}
            onToggle={(idx, speak) =>
              toggle(flipVideo, setFlipVideo, idx, speak)
            }
          />
        </section>

        <section id="hw61-cards" className="lesson22-block panel">
          <div className="lesson22-section-head">
            <p className="page-kicker">1a · Flashcards</p>
            <h2>Gym words · вивчи 10+</h2>
            <p className="lead">Скажи англійською, потім перевір картку.</p>
          </div>
          <FlipGrid
            cards={gymNounAdjFlashcards}
            flipped={flipNoun}
            onToggle={(idx, speak) =>
              toggle(flipNoun, setFlipNoun, idx, speak)
            }
          />
        </section>

        <section id="hw61-verbs" className="lesson22-block panel">
          <div className="lesson22-section-head">
            <p className="page-kicker">1b · Verbs</p>
            <h2>run · walk · lift · stretch…</h2>
          </div>
          <FlipGrid
            cards={gymVerbFlashcards}
            flipped={flipVerb}
            onToggle={(idx, speak) =>
              toggle(flipVerb, setFlipVerb, idx, speak)
            }
          />
        </section>

        <section id="hw61-ps" className="lesson22-block panel">
          <div className="lesson22-section-head">
            <p className="page-kicker">2 · Present Simple</p>
            <h2>+ / − / ? · he/she/it</h2>
            <p className="lead">Обери правильну форму. Потім Check.</p>
          </div>
          <ol className="hw57-translate">
            {gymPresentSimpleGaps.map((item, index) => {
              const value = ps[item.id] ?? "";
              const ok = matchesAnyAnswer(value, [...item.answers]);
              return (
                <li key={item.id}>
                  <span>
                    {index + 1}. {item.before} ______ {item.after}
                  </span>
                  <select
                    className={gapInputClass(psChecked, value, ok)}
                    value={value}
                    onChange={(e) =>
                      setPs((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                  >
                    <option value="">—</option>
                    {item.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {psChecked && value && !ok ? (
                    <p className="hw57-key">{item.answers[0]}</p>
                  ) : null}
                </li>
              );
            })}
          </ol>
          <CheckBar
            checked={psChecked}
            score={psScore}
            total={gymPresentSimpleGaps.length}
            onCheck={() => setPsChecked(true)}
            onReset={() => {
              setPs({});
              setPsChecked(false);
            }}
          />
        </section>

        <section id="hw61-ua" className="lesson22-block panel">
          <div className="lesson22-section-head">
            <p className="page-kicker">3 · Translate</p>
            <h2>UA → EN</h2>
            <p className="lead">Переклади речення. Потім натисни Check.</p>
          </div>
          <ol className="hw57-translate">
            {gymUaTranslate.map((item, index) => {
              const value = ua[item.id] ?? "";
              const ok = matchesAnyAnswer(value, [...item.answers]);
              return (
                <li key={item.id}>
                  <span>
                    {index + 1}. {item.ua}
                  </span>
                  <input
                    className={gapInputClass(uaChecked, value, ok)}
                    value={value}
                    onChange={(e) =>
                      setUa((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    autoComplete="off"
                  />
                  {uaChecked && value.trim() && !ok ? (
                    <p className="hw57-key">{item.answers[0]}</p>
                  ) : null}
                </li>
              );
            })}
          </ol>
          <CheckBar
            checked={uaChecked}
            score={uaScore}
            total={gymUaTranslate.length}
            onCheck={() => setUaChecked(true)}
            onReset={() => {
              setUa({});
              setUaChecked(false);
            }}
          />
        </section>

        <section id="hw61-write" className="lesson22-block panel">
          <div className="lesson22-section-head">
            <p className="page-kicker">4 · Writing</p>
            <h2>5 sentences about you</h2>
            <p className="lead">
              Напиши 5 речень: I go to the gym on… / I like… / I can… / He/She
              goes… / I don’t…
            </p>
          </div>
          <textarea
            className="l25-writing-area"
            rows={10}
            value={writing}
            onChange={(e) => setWriting(e.target.value)}
            placeholder={
              "I go to the gym on Monday.\nI like running.\nI can swim.\nMy sister goes swimming.\nI don’t lift heavy weights."
            }
          />
        </section>

        <section id="hw61-video-actions" className="lesson22-block panel">
          <div className="lesson22-section-head">
            <p className="page-kicker">5 · Self-study video</p>
            <h2>Gym actions vocabulary</h2>
            <p className="lead">
              Подивись відео в кінці ДЗ. Потім вивчи дії: push-ups, squats,
              plank, lunges…
            </p>
          </div>
          <div className="l22-video-wrap">
            <iframe
              src={`https://www.youtube.com/embed/${hw61GymActionsVideoId}`}
              title="Gym actions vocabulary"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <section id="hw61-actions-words" className="lesson22-block panel">
          <div className="lesson22-section-head">
            <p className="page-kicker">5b · Words from the video</p>
            <h2>Gym actions</h2>
            <p className="lead">Скажи англійською, потім перевір картку.</p>
          </div>
          <FlipGrid
            cards={hw61ActionsFlashcards}
            flipped={flipActions}
            onToggle={(idx, speak) =>
              toggle(flipActions, setFlipActions, idx, speak)
            }
          />
        </section>

        <HomeworkSubmit
          lessonId="61"
          writing={writing}
          appendix={appendix}
          quizDone={psChecked && uaChecked}
          quizScore={psScore + uaScore}
          showListeningCheck={false}
          minWritingLength={40}
          emptyMessage="Напиши 5 речень про себе (блок 4), потім надішли."
        />
      </div>
    </div>
  );
}
