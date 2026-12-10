import { useState } from "react";
import { HomeworkSubmit } from "../components/HomeworkSubmit";
import { studyFlashcards } from "../content/lessons/lesson-63/vocabulary";
import { suggestionFlashcards } from "../content/lessons/lesson-63/suggestions";
import { speakEnglish } from "../utils/speech";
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

/** Homework for Lesson 63 — flashcards only. */
export default function HW63() {
  const [studyOpen, setStudyOpen] = useState<number[]>([]);
  const [suggestOpen, setSuggestOpen] = useState<number[]>([]);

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

  return (
    <div className="page-shell lesson-page">
      <header className="page-hero panel">
        <p className="page-kicker">HW63</p>
        <h1>Memorise lesson 63</h1>
        <p className="page-subtitle">
          Картки: скажи англійською, потім натисни.
        </p>
      </header>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>1 · Study habits</h2>
        <p>Українською спереду, англійською ззаду.</p>
        <FlashGrid
          cards={studyFlashcards}
          flipped={studyOpen}
          onToggle={(idx, speak) => toggle(studyOpen, setStudyOpen, idx, speak)}
        />
      </section>

      <section className="panel" style={{ padding: "1rem 1.1rem" }}>
        <h2>2 · Suggestions</h2>
        <p>Фрази, щоб щось запропонувати і відповісти.</p>
        <FlashGrid
          cards={suggestionFlashcards}
          flipped={suggestOpen}
          onToggle={(idx, speak) =>
            toggle(suggestOpen, setSuggestOpen, idx, speak)
          }
        />
      </section>

      <HomeworkSubmit
        lessonId="63"
        writing=""
        quizDone
        minWritingLength={0}
        showListeningCheck={false}
        showQuizStatus={false}
        description="Окремий текст писати не потрібно. Надішли, коли переглянеш картки."
        emptyMessage=""
      />
    </div>
  );
}
