import { useState } from "react";
import type { CustomSection } from "../../../types/lesson";
import "../lessonWorkspace.css";
import "./usefulPhrases.css";

type PhraseItem = {
  id: string;
  phrase: string;
  answer: string;
};

type PhraseGroup = {
  heading: string;
  items: PhraseItem[];
};

type Props = {
  boxTitle?: string;
  groups?: PhraseGroup[];
  choices?: string[];
};

/** Roadmap Useful phrases box with a 1 / 2 / 3 choice on each line. */
export function UsefulPhrasesSection({ section }: { section: CustomSection }) {
  const props = (section.props ?? {}) as Props;
  const groups = props.groups ?? [];
  const choices = props.choices ?? ["1", "2", "3"];
  const boxTitle = props.boxTitle ?? "Useful phrases";
  const items = groups.flatMap((group) => group.items);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const score = items.filter((item) => answers[item.id] === item.answer).length;

  const choose = (id: string, value: string) => {
    setChecked(false);
    setAnswers((prev) => ({ ...prev, [id]: value }));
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
      <div className="uph-card">
        <h3 className="uph-title">{boxTitle}</h3>
        <div className="uph-body">
          {groups.map((group) => (
            <div key={group.heading} className="uph-group">
              <h4 className="uph-heading">{group.heading}</h4>
              <ul className="uph-list">
                {group.items.map((item) => {
                  const selected = answers[item.id] ?? "";
                  return (
                    <li key={item.id} className="uph-line">
                      <span className="uph-phrase">{item.phrase}</span>
                      <span
                        className="uph-choices"
                        role="radiogroup"
                        aria-label={`${item.phrase}. Which conversation?`}
                      >
                        {choices.map((choice) => {
                          const on = selected === choice;
                          const isCorrect = choice === item.answer;
                          let cls = "uph-choice";
                          if (on) cls += " is-selected";
                          if (checked && on && isCorrect) cls += " is-ok";
                          if (checked && on && !isCorrect) cls += " is-err";
                          return (
                            <button
                              key={choice}
                              type="button"
                              role="radio"
                              aria-checked={on}
                              className={cls}
                              onClick={() => choose(item.id, choice)}
                            >
                              {choice}
                            </button>
                          );
                        })}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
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
            {score} / {items.length}
          </span>
        ) : null}
        <button
          type="button"
          className="lw-mini-btn"
          onClick={() => {
            const next: Record<string, string> = {};
            for (const item of items) next[item.id] = item.answer;
            setAnswers(next);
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
      <p className="lw-a11y-feedback" role="status" aria-live="polite">
        {checked ? `You got ${score} out of ${items.length} correct.` : ""}
      </p>
    </section>
  );
}
