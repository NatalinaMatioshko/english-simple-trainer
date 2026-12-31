import type { CustomSection } from "../../../types/lesson";
import "../lessonWorkspace.css";
import "./goalQuote.css";

const LINES = ["A goal", "without", "a plan", "is just", "a wish"];

/** Quote that opens the Goals topic. Section content, no poster background. */
export function GoalQuoteSection({ section }: { section: CustomSection }) {
  return (
    <section id={section.id} className="lw-block panel">
      <div className="lw-section-head">
        {section.kicker ? <p className="page-kicker">{section.kicker}</p> : null}
        <h2>{section.title}</h2>
        {section.description ? (
          <p className="lw-section-desc">{section.description}</p>
        ) : null}
      </div>
      <figure className="l67-goal-quote">
        <span className="l67-goal-quote-mark l67-goal-quote-mark--open" aria-hidden="true">
          “
        </span>
        <span className="l67-goal-quote-frame l67-goal-quote-frame--tl" aria-hidden="true" />
        <span className="l67-goal-quote-frame l67-goal-quote-frame--br" aria-hidden="true" />
        <blockquote>
          {LINES.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </blockquote>
        <span className="l67-goal-quote-mark l67-goal-quote-mark--close" aria-hidden="true">
          ”
        </span>
      </figure>
    </section>
  );
}
