import { useState } from "react";
import type { CustomSection } from "../../../types/lesson";
import { matchesAnyAnswer } from "../../../utils/text";
import "../lessonWorkspace.css";
import "./goalsReading.css";

type ReadingPart =
  | { text: string }
  | { n: number; verb: string; answers: string[] };

type Speaker = {
  name: string;
  parts: ReadingPart[];
};

type Props = {
  speakers?: Speaker[];
};

function isGap(part: ReadingPart): part is { n: number; verb: string; answers: string[] } {
  return "n" in part;
}

/** Book-style goals text with numbered collocation gaps. Drawn in the page, not a photo. */
export function GoalsReadingSection({ section }: { section: CustomSection }) {
  const props = (section.props ?? {}) as Props;
  const speakers = props.speakers ?? [];
  const gaps = speakers.flatMap((speaker) => speaker.parts.filter(isGap));
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const score = gaps.filter((gap) =>
    matchesAnyAnswer(answers[gap.n] ?? "", gap.answers),
  ).length;

  return (
    <section id={section.id} className="lw-block panel">
      <div className="lw-section-head">
        {section.kicker ? <p className="page-kicker">{section.kicker}</p> : null}
        <h2>{section.title}</h2>
        {section.description ? (
          <p className="lw-section-desc">{section.description}</p>
        ) : null}
      </div>

      <ol className="l67-goals-steps">
        <li>
          <strong>2a</strong> Listen and match the speakers with photos A–E.
          There are ten speakers but only five photos.
        </li>
        <li>
          <strong>b</strong> Listen again and read the text. Complete phrases
          1–10.
        </li>
        <li>
          <strong>c</strong> Listen and repeat phrases 1–10.
        </li>
      </ol>

      <article className="l67-goals-box">
        <h3>What are your goals?</h3>
        <div className="l67-goals-text">
          {speakers.map((speaker) => (
            <p key={speaker.name}>
              <strong>{speaker.name}:</strong>{" "}
              {speaker.parts.map((part, index) =>
                isGap(part) ? (
                  <span key={`${speaker.name}-${part.n}`} className="l67-goals-gap">
                    <sup>{part.n}</sup>
                    <mark>{part.verb}</mark>{" "}
                    <input
                      className={`lw-gap-input${
                        checked
                          ? matchesAnyAnswer(answers[part.n] ?? "", part.answers)
                            ? " is-ok"
                            : " is-err"
                          : ""
                      }`}
                      value={answers[part.n] ?? ""}
                      onChange={(event) => {
                        setChecked(false);
                        setAnswers((prev) => ({
                          ...prev,
                          [part.n]: event.target.value,
                        }));
                      }}
                      aria-label={`Phrase ${part.n}`}
                      autoComplete="off"
                    />
                  </span>
                ) : (
                  <span key={`${speaker.name}-t-${index}`}>{part.text}</span>
                ),
              )}
            </p>
          ))}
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
          <span className="lw-muted">
            {score} / {gaps.length}
          </span>
        ) : null}
        <button
          type="button"
          className="lw-mini-btn"
          onClick={() => {
            setAnswers(
              Object.fromEntries(gaps.map((gap) => [gap.n, gap.answers[0] ?? ""])),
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
            setAnswers({});
            setChecked(false);
          }}
        >
          Reset
        </button>
      </div>
    </section>
  );
}
