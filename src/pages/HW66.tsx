import { useState } from "react";
import { HomeworkSubmit } from "../components/HomeworkSubmit";
import { CheckBar } from "../components/lesson38/L38Ui";
import { gapInputClass } from "../components/lesson31/gapInputClass";
import {
  hw66Choices,
  hw66ChristmasCards,
  hw66Gaps,
  hw66NewYearCards,
  hw66Translate,
} from "../content/lessons/lesson-66/homework";
import { speakEnglish } from "../utils/speech";
import { matchesAnyAnswer } from "../utils/text";
import "../styles/lesson22.css";
import "../styles/lesson25.css";

type Card = { readonly front: string; readonly back: string };

function FlashGrid({
  cards,
  flipped,
  onToggle,
}: {
  cards: readonly Card[];
  flipped: number[];
  onToggle: (idx: number, speak: string) => void;
}) {
  return (
    <div className="l22-vocab-grid" style={{ marginTop: "0.65rem" }}>
      {cards.map((card, idx) => {
        const isFlipped = flipped.includes(idx);
        return (
          <button
            key={card.back}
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

/** Homework for Lesson 66 — cards, going to / want to, one sentence. */
export default function HW66() {
  const [christmasOpen, setChristmasOpen] = useState<number[]>([]);
  const [nightOpen, setNightOpen] = useState<number[]>([]);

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

  const [gaps, setGaps] = useState<Record<string, string>>({});
  const [gapsChecked, setGapsChecked] = useState(false);
  const gapsScore = hw66Gaps.filter((item) =>
    matchesAnyAnswer(gaps[item.id] ?? "", [...item.answers]),
  ).length;

  const [choices, setChoices] = useState<Record<string, string>>({});
  const [choicesChecked, setChoicesChecked] = useState(false);
  const choicesScore = hw66Choices.filter(
    (item) => choices[item.id] === item.answer,
  ).length;

  const [ua, setUa] = useState<Record<string, string>>({});
  const [uaChecked, setUaChecked] = useState(false);
  const uaScore = hw66Translate.filter((item) =>
    matchesAnyAnswer(ua[item.id] ?? "", [...item.answers]),
  ).length;

  const [writing, setWriting] = useState("");

  const appendix = [
    "Gaps",
    ...hw66Gaps.map((item) => `${item.before} ${gaps[item.id] ?? ""} ${item.after}`.trim()),
    "",
    "Choose",
    ...hw66Choices.map((item) => `${item.prompt} → ${choices[item.id] ?? ""}`),
    "",
    "UA → EN",
    ...hw66Translate.map((item) => `${item.ua} → ${ua[item.id] ?? ""}`),
  ].join("\n");

  return (
    <div className="page-shell lesson-page">
      <header className="page-hero panel">
        <p className="page-kicker">HW66</p>
        <h1>Christmas and New Year plans</h1>
        <p className="page-subtitle">
          Картки, I'm going to з am, I want to, і одне речення Next year, I
          want to…
        </p>
      </header>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>1 · Christmas words</h2>
        <p>Скажи англійською, потім натисни. Це слова, які на уроці не згадалися з пам’яті.</p>
        <FlashGrid
          cards={hw66ChristmasCards}
          flipped={christmasOpen}
          onToggle={(idx, speak) =>
            toggle(christmasOpen, setChristmasOpen, idx, speak)
          }
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>2 · New Year words</h2>
        <p>New Year's Eve — 31 December. New Year's Day — 1 January.</p>
        <FlashGrid
          cards={hw66NewYearCards}
          flipped={nightOpen}
          onToggle={(idx, speak) => toggle(nightOpen, setNightOpen, idx, speak)}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>3 · am / to / are</h2>
        <p>Допиши одне слово. Потім Check.</p>
        <ol className="hw57-translate">
          {hw66Gaps.map((item, index) => {
            const value = gaps[item.id] ?? "";
            const ok = matchesAnyAnswer(value, [...item.answers]);
            return (
              <li key={item.id}>
                <span>
                  {index + 1}. {item.before}{" "}
                  <input
                    className={gapInputClass(gapsChecked, value, ok)}
                    value={value}
                    onChange={(e) =>
                      setGaps((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    autoComplete="off"
                  />{" "}
                  {item.after}
                </span>
                {gapsChecked && value.trim() && !ok ? (
                  <p className="hw57-key">{item.answers[0]}</p>
                ) : null}
              </li>
            );
          })}
        </ol>
        <CheckBar
          checked={gapsChecked}
          score={gapsScore}
          total={hw66Gaps.length}
          onCheck={() => setGapsChecked(true)}
          onReset={() => {
            setGaps({});
            setGapsChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>4 · Choose</h2>
        <p>Обери правильну відповідь. Потім Check.</p>
        <ol className="hw57-translate">
          {hw66Choices.map((item) => {
            const value = choices[item.id] ?? "";
            const ok = value === item.answer;
            return (
              <li key={item.id}>
                <span>{item.prompt}</span>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.4rem" }}>
                  {item.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`l25-cr-mini-btn${value === option ? " is-on" : ""}`}
                      onClick={() =>
                        setChoices((prev) => ({ ...prev, [item.id]: option }))
                      }
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {choicesChecked && value && !ok ? (
                  <p className="hw57-key">{item.answer}</p>
                ) : null}
              </li>
            );
          })}
        </ol>
        <CheckBar
          checked={choicesChecked}
          score={choicesScore}
          total={hw66Choices.length}
          onCheck={() => setChoicesChecked(true)}
          onReset={() => {
            setChoices({});
            setChoicesChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>5 · UA → EN</h2>
        <p>Напиши повне речення. У I'm going to має бути am.</p>
        <ol className="hw57-translate">
          {hw66Translate.map((item, index) => {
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
          total={hw66Translate.length}
          onCheck={() => setUaChecked(true)}
          onReset={() => {
            setUa({});
            setUaChecked(false);
          }}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>6 · One sentence</h2>
        <p>Напиши одне речення. Більше тексту не треба.</p>
        <label>
          Next year, I want to…
          <input
            className="l22-gap-input"
            style={{ display: "block", width: "100%", marginTop: "0.4rem" }}
            value={writing}
            onChange={(e) => setWriting(e.target.value)}
            placeholder="Next year, I want to learn English."
            autoComplete="off"
          />
        </label>
      </section>

      <HomeworkSubmit
        lessonId="66"
        writing={writing}
        appendix={appendix}
        quizDone={gapsChecked && choicesChecked && uaChecked}
        quizScore={gapsScore + choicesScore + uaScore}
        showListeningCheck={false}
        minWritingLength={8}
        description="Надішли одне речення Next year, I want to… і результати вправ."
      />
    </div>
  );
}
