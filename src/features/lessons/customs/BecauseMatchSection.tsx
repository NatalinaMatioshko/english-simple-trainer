import { useState } from "react";
import type { CustomSection } from "../../../types/lesson";
import "./becauseMatch.css";

type Question = {
  id: string;
  question: string;
  answer: string;
};

type Answer = {
  id: string;
  text: string;
};

type Props = {
  heading?: string;
  intro?: string;
  /** Name inside the intro, shown emphasised */
  highlight?: string;
  questions?: Question[];
  answers?: Answer[];
};

function IntroLine({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight) return <>{text}</>;
  const at = text.indexOf(highlight);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <strong className="bm-name">{highlight}</strong>
      {text.slice(at + highlight.length)}
    </>
  );
}

function pickClass(on: boolean, checked: boolean, correct: boolean): string {
  let cls = "bm-pick";
  if (on) cls += " is-selected";
  if (checked && correct) cls += " is-ok";
  else if (checked && on) cls += " is-err";
  return cls;
}

/** Roadmap 9C 4a · “Because …” reading card with a letter match. */
export function BecauseMatchSection({ section }: { section: CustomSection }) {
  const props = (section.props ?? {}) as Props;
  const questions = props.questions ?? [];
  const answers = props.answers ?? [];
  const letters = answers.map((item) => item.id);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const score = questions.filter((q) => picked[q.id] === q.answer).length;

  const choose = (id: string, letter: string) => {
    setChecked(false);
    setPicked((prev) => ({ ...prev, [id]: letter }));
  };

  return (
    <section id={section.id} className="lw-block panel">
      <div className="lw-section-head">
        {section.kicker ? <p className="page-kicker">{section.kicker}</p> : null}
        <h2>{section.title}</h2>
        {section.description ? (
          <p className="lw-section-desc">{section.description}</p>
        ) : null}
      </div>

      <article className="bm-card" aria-label={props.heading ?? "Because"}>
        <h3 className="bm-head">{props.heading ?? "Because …"}</h3>
        {props.intro ? (
          <p className="bm-intro">
            <IntroLine text={props.intro} highlight={props.highlight} />
          </p>
        ) : null}

        <div className="bm-cols">
          <ol className="bm-col">
            {questions.map((q) => (
              <li key={q.id} className="bm-q">
                <span className="bm-badge" aria-hidden="true">
                  {q.id}
                </span>
                <div className="bm-q-body">
                  <p className="bm-q-text">{q.question}</p>
                  <div
                    className="bm-picks"
                    role="radiogroup"
                    aria-label={`Question ${q.id}. ${q.question}`}
                  >
                    {letters.map((letter) => {
                      const on = picked[q.id] === letter;
                      return (
                        <button
                          key={letter}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          className={pickClass(on, checked, letter === q.answer)}
                          onClick={() => choose(q.id, letter)}
                        >
                          {letter}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <ul className="bm-col bm-answers">
            {answers.map((item) => (
              <li key={item.id} className="bm-a">
                <span className="bm-badge" aria-hidden="true">
                  {item.id}
                </span>
                <p className="bm-a-text">
                  <span className="lw-visually-hidden">{item.id}. </span>
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <div className="lw-actions">
        <button
          type="button"
          className="lw-check-btn"
          onClick={() => setChecked(true)}
        >
          Check
        </button>
        {checked ? (
          <span className="lw-muted" aria-hidden="true">
            {score} / {questions.length}
          </span>
        ) : null}
        <button
          type="button"
          className="lw-mini-btn"
          onClick={() => {
            setPicked(
              Object.fromEntries(questions.map((q) => [q.id, q.answer])),
            );
            setChecked(true);
          }}
        >
          Show answers
        </button>
        <button
          type="button"
          className="lw-mini-btn"
          onClick={() => {
            setPicked({});
            setChecked(false);
          }}
        >
          Reset
        </button>
      </div>
      <p className="lw-a11y-feedback" role="status" aria-live="polite">
        {checked
          ? `${score} correct, ${questions.length - score} not correct yet.`
          : ""}
      </p>
    </section>
  );
}
