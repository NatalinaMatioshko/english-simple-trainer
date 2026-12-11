import { useState } from "react";
import type { CustomSection } from "../../../types/lesson";
import { matchesAnyAnswer } from "../../../utils/text";
import "./whyBecauseGrammar.css";

type Gap = {
  id: string;
  /** Preferred book answer, used by Show answers */
  answer: string;
  answers?: readonly string[];
};

type Props = {
  boxTitle?: string;
  /** Blanks 1–3 · Why + do + subject + verb */
  doGaps?: Gap[];
  /** Blank 4 · Why + have + subject + got */
  haveGaps?: Gap[];
};

function accepted(item: Gap): readonly string[] {
  return item.answers && item.answers.length > 0 ? item.answers : [item.answer];
}

function gapClass(checked: boolean, value: string, item: Gap): string {
  if (!checked || !value.trim()) return "wbg-gap";
  return matchesAnyAnswer(value, accepted(item))
    ? "wbg-gap is-ok"
    : "wbg-gap is-err";
}

function GapFields({
  items,
  values,
  checked,
  onChange,
}: {
  items: Gap[];
  values: Record<string, string>;
  checked: boolean;
  onChange: (id: string, value: string) => void;
}) {
  return (
    <div className="wbg-gaps">
      {items.map((item) => {
        const value = values[item.id] ?? "";
        const n = item.id.replace(/\D/g, "") || item.id;
        return (
          <label key={item.id} className="wbg-gap-row">
            <span className="wbg-n" aria-hidden="true">
              {n}
            </span>
            <input
              type="text"
              className={gapClass(checked, value, item)}
              value={value}
              onChange={(e) => onChange(item.id, e.target.value)}
              aria-label={`Blank ${n}`}
              autoComplete="off"
              spellCheck={false}
            />
          </label>
        );
      })}
    </div>
  );
}

/** Roadmap 9C exercise 5 · why / because grammar box with four Why gaps. */
export function WhyBecauseGrammarSection({
  section,
}: {
  section: CustomSection;
}) {
  const props = (section.props ?? {}) as Props;
  const doGaps = props.doGaps ?? [];
  const haveGaps = props.haveGaps ?? [];
  const gaps = [...doGaps, ...haveGaps];
  const boxTitle = props.boxTitle ?? "why and because";
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const setGap = (id: string, value: string) => {
    setChecked(false);
    setValues((prev) => ({ ...prev, [id]: value }));
  };

  const score = gaps.filter((item) =>
    matchesAnyAnswer(values[item.id] ?? "", accepted(item)),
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
      <p className="wbg-help">Use Exercise 4a to help you.</p>

      <article className="wbg-card" aria-label={boxTitle}>
        <h3 className="wbg-title">{boxTitle}</h3>

        <div className="wbg-body">
          <h4 className="wbg-heading">Ask for reasons with why</h4>
          <div className="wbg-scroll">
            <table className="wbg-table">
              <thead>
                <tr>
                  <th scope="col">Question</th>
                  <th scope="col">Example</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Why + be</th>
                  <td>
                    <strong>Why</strong> is English difficult for you?
                  </td>
                </tr>
                <tr>
                  <th scope="row">Why + do + subject + verb</th>
                  <td>
                    <GapFields
                      items={doGaps}
                      values={values}
                      checked={checked}
                      onChange={setGap}
                    />
                  </td>
                </tr>
                <tr>
                  <th scope="row">Why + have + subject + got</th>
                  <td>
                    <GapFields
                      items={haveGaps}
                      values={values}
                      checked={checked}
                      onChange={setGap}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4 className="wbg-heading wbg-heading--next">
            Give reasons with because
          </h4>
          <p className="wbg-formula">
            Statement + <strong>because</strong> + reason
          </p>
          <p className="wbg-ex">
            Bianca studies English <strong>because</strong> she uses it for her
            work.
          </p>
          <p className="wbg-ex">
            English is difficult for Bianca <strong>because</strong> she
            can&apos;t remember all the new words.
          </p>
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
            {score} / {gaps.length}
          </span>
        ) : null}
        <button
          type="button"
          className="lw-mini-btn"
          onClick={() => {
            setValues(
              Object.fromEntries(gaps.map((item) => [item.id, item.answer])),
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
            setValues({});
            setChecked(false);
          }}
        >
          Reset
        </button>
      </div>
      <p className="lw-a11y-feedback" role="status" aria-live="polite">
        {checked
          ? `${score} correct, ${gaps.length - score} not correct yet.`
          : ""}
      </p>
    </section>
  );
}
