import { useState } from "react";
import type { CustomSection } from "../../../types/lesson";
import "./songLyrics.css";

type LyricLine = { en: string; ua: string };

type Props = {
  lines?: LyricLine[];
};

/** English lyric lines. Ukrainian translation opens only on click. */
export function SongLyricsSection({ section }: { section: CustomSection }) {
  const lines = ((section.props ?? {}) as Props).lines ?? [];
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id={section.id} className="lw-block panel">
      <div className="lw-section-head">
        {section.kicker ? <p className="page-kicker">{section.kicker}</p> : null}
        <h2>{section.title}</h2>
        {section.description ? (
          <p className="lw-section-desc">{section.description}</p>
        ) : null}
      </div>
      <ol className="l61-lyrics">
        {lines.map((line, index) => {
          const isOpen = open === index;
          return (
            <li key={`${line.en}-${index}`}>
              <button
                type="button"
                className={`l61-lyric${isOpen ? " is-open" : ""}`}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="l61-lyric-en">{line.en}</span>
                <span className="l61-lyric-hint">
                  {isOpen ? "сховати" : "переклад"}
                </span>
              </button>
              {isOpen ? <p className="l61-lyric-ua">{line.ua}</p> : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
