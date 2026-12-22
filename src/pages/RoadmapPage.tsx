import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import CoveredTopicsRoadmap from "../components/CoveredTopicsRoadmap";
import { FaceButton } from "../components/FaceButton";
import RoadmapSection from "../components/RoadmapSection";
import { useAuth } from "../context/AuthContext";
import { canUseStudentTools } from "../utils/lessonAccess";
import {
  RotatingWord,
  type RotatingWordItem,
} from "../components/RotatingWord";
import "../styles/pages.css";
import "../styles/roadmap.css";

const heroRotateWords: RotatingWordItem[] = [
  { text: "Trainer", tone: "primary" },
  { text: "Speaking", tone: "accent" },
  { text: "Listening", tone: "success" },
  { text: "Reading", tone: "error" },
  { text: "Progress", tone: "night" },
];

export default function RoadmapPage() {
  const { access, loading } = useAuth();
  const showLessons = !loading && canUseStudentTools(access);
  const blocked = !loading && access.status === "blocked";
  const roadmapRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const sync = () => {
      if (mq.matches && roadmapRef.current) {
        roadmapRef.current.open = true;
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div className="page-shell page-shell--roadmap">
      <header className="page-hero panel hero-home">
        <div className="hero-home__copy">
          <p className="page-kicker">English practice space</p>
          <h1 className="home-hero-title">
            English Simple{" "}
            <RotatingWord
              words={heroRotateWords}
              className="home-hero-rotate"
            />
          </h1>
          <p className="page-subtitle">
            A simple learning hub. Live lessons now go through Study habits ·
            again (Lesson 64): flashcards, why / because, and suggestions.
          </p>
        </div>
        <FaceButton />
      </header>

      <blockquote className="home-quote panel">
        <p>«Циклічне повторення в різних контекстах»</p>
      </blockquote>

      {showLessons ? (
        <>
          <details ref={roadmapRef} className="home-roadmap-details">
            <summary className="home-roadmap-summary">
              <span>Roadmap</span>
              <span className="home-roadmap-chevron" aria-hidden="true">
                ▾
              </span>
            </summary>
            <RoadmapSection />
            <button
              type="button"
              className="home-roadmap-fold"
              onClick={() => {
                const el = roadmapRef.current;
                if (!el) return;
                el.open = false;
                el.scrollIntoView({ block: "start", behavior: "smooth" });
              }}
            >
              Hide roadmap
            </button>
          </details>

          <section className="home-covered-roadmap">
            <CoveredTopicsRoadmap id="home-a1-covered" />
          </section>
        </>
      ) : loading ? null : blocked ? (
        <section className="panel" style={{ padding: "1.25rem 1.5rem" }}>
          <p className="page-kicker">Доступ</p>
          <h2>Уроки зараз закриті</h2>
          <p className="page-subtitle">
            Цей акаунт ще не активний на платформі. Відкрий кабінет, щоб
            побачити деталі, або напиши вчителю.
          </p>
          <Link className="action-btn primary" to="/cabinet">
            Кабінет
          </Link>
        </section>
      ) : (
        <section className="panel" style={{ padding: "1.25rem 1.5rem" }}>
          <p className="page-kicker">Уроки</p>
          <h2>Увійди, щоб відкрити свої уроки</h2>
          <p className="page-subtitle">
            Каталог і сторінки уроків доступні після входу. Вчитель відкриває
            потрібні уроки в картці учня.
          </p>
          <Link className="action-btn primary" to="/login">
            Увійти
          </Link>
        </section>
      )}
    </div>
  );
}
