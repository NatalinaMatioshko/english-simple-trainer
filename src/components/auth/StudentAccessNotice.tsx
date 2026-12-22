import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function StudentAccessNotice() {
  const { access, logOut } = useAuth();
  const reason = access.status === "blocked" ? access.reason : "missing";

  const title =
    reason === "inactive"
      ? "Доступ вимкнено"
      : reason === "error"
        ? "Не вдалося перевірити доступ"
        : "Картки учня немає";

  const copy =
    reason === "inactive"
      ? "Твій акаунт зараз неактивний. Уроки й домашні завдання закриті. Напиши вчителю, щоб знову відкрити доступ."
      : reason === "error"
        ? "Платформа не змогла прочитати картку учня. Онови сторінку або напиши вчителю."
        : "Цей Google-акаунт ще не доданий до учнів платформи. Уроки й домашні завдання закриті. Напиши вчителю.";

  return (
    <div className="page-shell">
      <section className="panel" style={{ padding: "1.25rem 1.5rem" }}>
        <p className="page-kicker">Доступ</p>
        <h1>{title}</h1>
        <p className="page-subtitle">{copy}</p>
        <div className="dash-card-actions" style={{ marginTop: "1rem" }}>
          <Link className="action-btn secondary" to="/">
            На головну
          </Link>
          <button
            type="button"
            className="action-btn primary"
            onClick={() => void logOut()}
          >
            Вийти
          </button>
        </div>
      </section>
    </div>
  );
}
