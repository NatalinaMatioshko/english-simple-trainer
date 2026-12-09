import { useState } from "react";
import { HomeworkSubmit } from "../components/HomeworkSubmit";
import { CheckBar } from "../components/lesson38/L38Ui";
import { gapInputClass } from "../components/lesson31/gapInputClass";
import { biancaQuestions, studySentenceGaps } from "../content/lessons/lesson-63/activities";
import { studyFlashcards } from "../content/lessons/lesson-63/vocabulary";
import { speakEnglish } from "../utils/speech";
import { matchesAnyAnswer } from "../utils/text";
import "../styles/lesson22.css";
import "../styles/lesson25.css";

/** Homework for Lesson 63 — study habits, why / because. */
export default function HW63() {
  const [flipped, setFlipped] = useState<number[]>([]);
  const [gaps, setGaps] = useState<Record<string, string>>({});
  const [gapsChecked, setGapsChecked] = useState(false);
  const [letters, setLetters] = useState<Record<string, string>>({});
  const [lettersChecked, setLettersChecked] = useState(false);
  const [writing, setWriting] = useState("");

  const toggle = (idx: number, speak: string) => {
    const open = flipped.includes(idx);
    if (!open) speakEnglish(speak);
    setFlipped(open ? flipped.filter((i) => i !== idx) : [...flipped, idx]);
  };

  const gapScore = studySentenceGaps.filter((item) =>
    matchesAnyAnswer(gaps[item.id] ?? "", item.answers),
  ).length;
  const letterScore = biancaQuestions.filter(
    (item) => (letters[item.id] ?? "").trim().toUpperCase() === item.answer,
  ).length;
  const wrote = writing.trim().length >= 40;

  return (
    <div className="page-shell lesson-page">
      <header className="page-hero panel">
        <p className="page-kicker">HW63</p>
        <h1>Study habits</h1>
        <p className="page-subtitle">Картки, речення, why/because і короткий текст.</p>
      </header>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>1 · Flashcards</h2>
        <p>Скажи англійською, потім натисни.</p>
        <div className="l22-vocab-grid" style={{ marginTop: "0.65rem" }}>
          {studyFlashcards.map((card, idx) => {
            const isFlipped = flipped.includes(idx);
            return (
              <button
                key={card.back}
                type="button"
                className={`l22-vocab-card${isFlipped ? " l22-vocab-card--flipped" : ""}`}
                onClick={() => toggle(idx, card.back)}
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
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>2 · Sentences</h2>
        <ol className="lw-gap-list">
          {studySentenceGaps.map((item) => {
            const value = gaps[item.id] ?? "";
            const ok = gapsChecked && matchesAnyAnswer(value, item.answers);
            return (
              <li key={item.id}>
                {item.before}{" "}
                <input
                  className={gapInputClass(gapsChecked, value, ok)}
                  value={value}
                  onChange={(e) => {
                    setGapsChecked(false);
                    setGaps((prev) => ({ ...prev, [item.id]: e.target.value }));
                  }}
                  aria-label={item.before}
                />{" "}
                {item.after}
              </li>
            );
          })}
        </ol>
        <CheckBar
          checked={gapsChecked}
          score={gapScore}
          total={studySentenceGaps.length}
          onCheck={() => setGapsChecked(true)}
          onReset={() => {
            setGaps({});
            setGapsChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>3 · Bianca · A–E</h2>
        <p>A teacher is good · B didn’t like the teacher · C exam on Saturday · D can’t remember words · E uses English for work</p>
        <ol>
          {biancaQuestions.map((item) => (
            <li key={item.id} style={{ marginBottom: "0.45rem" }}>
              {item.question}{" "}
              <input
                className={gapInputClass(
                  lettersChecked,
                  letters[item.id] ?? "",
                  (letters[item.id] ?? "").trim().toUpperCase() === item.answer,
                )}
                value={letters[item.id] ?? ""}
                onChange={(e) => {
                  setLettersChecked(false);
                  setLetters((prev) => ({ ...prev, [item.id]: e.target.value }));
                }}
                aria-label={item.question}
                style={{ width: "3rem" }}
              />
            </li>
          ))}
        </ol>
        <CheckBar
          checked={lettersChecked}
          score={letterScore}
          total={biancaQuestions.length}
          onCheck={() => setLettersChecked(true)}
          onReset={() => {
            setLetters({});
            setLettersChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>4 · Write</h2>
        <p>4 речення про свої звички. Хоча б два з because. Наприклад: I study in the evening because I work in the day.</p>
        <textarea
          value={writing}
          onChange={(e) => setWriting(e.target.value)}
          rows={6}
          style={{ width: "100%" }}
          aria-label="Your study habits"
        />
        <p>{wrote ? "Довжина ок." : "Напиши ще трохи."}</p>
      </section>

      <HomeworkSubmit
        lessonId="63"
        writing={writing}
        quizDone={gapScore === studySentenceGaps.length && letterScore === biancaQuestions.length}
      />
    </div>
  );
}
