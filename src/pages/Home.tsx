import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { vocabCategories } from "../data/vocab";
import { subscribeStudentVocab } from "../services/studentVocab";
import {
  fetchTeacherInbox,
  type TeacherInboxSummary,
} from "../services/teacherInbox";
import { fetchStudentProfiles } from "../services/students";
import { homeworkByLesson, homeworkHref } from "../data/homeworkList";
import {
  groupLessonScheduleByMonth,
  latestHeldScheduleEntry,
  lessonSchedule,
} from "../data/lessonSchedule";
import { lessonAnalyses } from "../data/lessonAnalyses";
import { lessons } from "../data/lessons";
import { canAccessLesson } from "../utils/lessonAccess";
import {
  buildCabinetStudents,
  scheduleBelongsToStudent,
} from "../utils/cabinetStudents";
import type { CustomVocabWord } from "../utils/customVocab";
import type { StudentProfile } from "../types/student";
import "../styles/pages.css";
import "../styles/dashboard.css";

function courseVocabCount(): number {
  return vocabCategories.reduce(
    (total, category) =>
      total + category.groups.reduce((sum, group) => sum + group.items.length, 0),
    0,
  );
}

function sortLessonIds(ids: string[]): string[] {
  return [...new Set(ids.filter(Boolean))].sort((a, b) => {
    const na = Number(a);
    const nb = Number(b);
    if (Number.isFinite(na) && Number.isFinite(nb)) return na - nb;
    return a.localeCompare(b, "uk");
  });
}

function lessonTitle(id: string): string {
  return lessons.find((lesson) => lesson.id === id)?.title ?? "";
}

function formatLessonIds(ids: string[]): string {
  return sortLessonIds(ids)
    .map((id) => {
      const title = lessonTitle(id);
      return title ? `${id} · ${title}` : id;
    })
    .join(", ");
}

function TeacherCabinet({
  displayName,
  latestLesson,
  latestHomework,
}: {
  displayName: string;
  latestLesson: (typeof lessons)[number] | undefined;
  latestHomework: (typeof homeworkByLesson)[number] | undefined;
}) {
  const { user, loading, isTeacher } = useAuth();
  const [words, setWords] = useState<CustomVocabWord[] | null>(null);
  const [inbox, setInbox] = useState<TeacherInboxSummary | null>(null);
  const [inboxError, setInboxError] = useState("");
  const [inboxLoading, setInboxLoading] = useState(true);
  const [profiles, setProfiles] = useState<StudentProfile[] | null>(null);
  const [profilesError, setProfilesError] = useState("");
  const [profilesLoading, setProfilesLoading] = useState(true);
  const [openScheduleMonth, setOpenScheduleMonth] = useState<number | null>(
    null,
  );

  const readyAnalyses = useMemo(
    () =>
      [...lessonAnalyses].sort((a, b) => {
        const na = Number(a.id);
        const nb = Number(b.id);
        if (Number.isFinite(na) && Number.isFinite(nb)) return nb - na;
        return b.id.localeCompare(a.id, "uk");
      }),
    [],
  );

  const scheduleByMonth = useMemo(
    () => groupLessonScheduleByMonth(lessonSchedule),
    [],
  );

  const openScheduleGroupIndex = scheduleByMonth.findIndex(
    (group) => group.month === openScheduleMonth,
  );
  const openScheduleGroup =
    openScheduleGroupIndex >= 0
      ? scheduleByMonth[openScheduleGroupIndex]
      : undefined;
  const openScheduleRowOffset =
    openScheduleGroupIndex >= 0
      ? scheduleByMonth
          .slice(0, openScheduleGroupIndex)
          .reduce((sum, item) => sum + item.entries.length, 0)
      : 0;

  const cabinetStudents = useMemo(
    () =>
      buildCabinetStudents(profiles, inbox, words, {
        teacherEmail: user?.email ?? "",
        teacherUid: user?.uid ?? "",
      }),
    [profiles, inbox, words, user?.email, user?.uid],
  );

  useEffect(() => {
    if (!user || loading) return;
    return subscribeStudentVocab(
      user,
      isTeacher,
      (next) => {
        setWords(next);
      },
      () => {
        setWords([]);
      },
    );
  }, [user, loading, isTeacher]);

  useEffect(() => {
    if (!user || loading) return;
    let cancelled = false;
    setInboxLoading(true);
    setInboxError("");
    void fetchTeacherInbox()
      .then((summary) => {
        if (cancelled) return;
        setInbox(summary);
        if (summary.homeworkDenied && summary.writingDenied) {
          setInboxError(
            "Не вдалося прочитати роботи. Перевір Firestore Rules для вчителя.",
          );
        }
      })
      .catch(() => {
        if (!cancelled) {
          setInboxError("Не вдалося завантажити роботи учнів.");
        }
      })
      .finally(() => {
        if (!cancelled) setInboxLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user, loading]);

  useEffect(() => {
    if (!user || loading) return;
    let cancelled = false;
    setProfilesLoading(true);
    setProfilesError("");
    void fetchStudentProfiles()
      .then((next) => {
        if (cancelled) return;
        setProfiles(next);
      })
      .catch(() => {
        if (!cancelled) {
          setProfiles(null);
          setProfilesError(
            "Не вдалося прочитати список учнів. Відкриті уроки лишаються невідомими.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setProfilesLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user, loading]);

  const homeworkItems =
    inbox?.items.filter((item) => item.source === "homework") ?? [];
  const writingItems =
    inbox?.items.filter((item) => item.source === "writing") ?? [];
  const newHomework = homeworkItems.filter((item) => !item.reviewed);
  const shownHomework = (newHomework.length > 0 ? newHomework : homeworkItems).slice(
    0,
    8,
  );
  const shownWriting = writingItems.filter((item) => !item.reviewed).slice(0, 4);

  return (
    <div className="page-shell dash">
      <section className="dash-welcome">
        <p className="dash-kicker">Кабінет вчителя</p>
        <h1>Привіт, {displayName}</h1>
        <p>
          Тут графік уроків, домашні роботи учнів, аналізи і прогрес кожного
          учня. Уроки лишаються тими самими — цей екран лише для тебе після
          входу.
        </p>
      </section>

      <section className="panel lesson-schedule" aria-labelledby="lesson-schedule-heading">
        <p className="dash-card-kicker">Графік уроків</p>
        <h2 id="lesson-schedule-heading">
          {lessonSchedule[0]?.student ?? "Петро"}
        </h2>
        {scheduleByMonth.length > 0 ? (
          <div className="lesson-schedule-groups">
            <div
              className="lesson-schedule-month-cubes"
              role="group"
              aria-label="Місяці графіка"
            >
              {scheduleByMonth.map((group, groupIndex) => {
                const isOpen = openScheduleMonth === group.month;
                return (
                  <button
                    key={`${group.month}-${groupIndex}`}
                    type="button"
                    className={`lesson-schedule-month-cube${
                      isOpen ? " is-open" : ""
                    }`}
                    aria-expanded={isOpen}
                    aria-controls="lesson-schedule-month-panel"
                    onClick={() =>
                      setOpenScheduleMonth((current) =>
                        current === group.month ? null : group.month,
                      )
                    }
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
            {openScheduleGroup ? (
              <section
                id="lesson-schedule-month-panel"
                className="lesson-schedule-month"
                aria-labelledby="lesson-schedule-month-heading"
              >
                <h3
                  id="lesson-schedule-month-heading"
                  className="lesson-schedule-month-heading"
                >
                  {openScheduleGroup.label}
                </h3>
                <ul className="lesson-schedule-list">
                  {openScheduleGroup.entries.map((entry, index) => {
                    const catalogTitle = lessons.find(
                      (lesson) => lesson.id === entry.lessonId,
                    )?.title;
                    const title = catalogTitle ?? entry.title;
                    const colorIndex = openScheduleRowOffset + index;
                    return (
                      <li
                        key={`${entry.lessonId}-${entry.date}`}
                        className={`lesson-schedule-row lesson-schedule-row--${colorIndex % 4}`}
                      >
                        <div className="lesson-schedule-date">
                          <span className="lesson-schedule-date-value">
                            {entry.date}
                          </span>
                        </div>
                        <div className="lesson-schedule-lesson">
                          <p className="lesson-schedule-number">
                            Урок {entry.lessonId}
                            {entry.planned ? " · заплановано" : ""}
                          </p>
                          <p className="lesson-schedule-title">{title}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ) : null}
          </div>
        ) : (
          <p className="dash-empty">Дат уроків поки немає.</p>
        )}
      </section>

      <section className="panel dash-continue" aria-labelledby="teacher-homework-heading">
        <p className="dash-card-kicker">Домашні роботи учнів</p>
        <h2 id="teacher-homework-heading">
          {inboxLoading
            ? "Завантаження…"
            : inbox
              ? newHomework.length > 0
                ? `${newHomework.length} нових`
                : homeworkItems.length > 0
                  ? "Усі переглянуті"
                  : "Здач поки немає"
              : "Домашні роботи"}
        </h2>
        {inboxError ? (
          <p className="dash-empty">{inboxError}</p>
        ) : inboxLoading ? (
          <p className="dash-card-copy">Читаю домашні роботи учнів…</p>
        ) : inbox?.homeworkDenied ? (
          <p className="dash-empty">
            Не вдалося прочитати домашні роботи. Перевір Firestore Rules для
            вчителя.
          </p>
        ) : shownHomework.length > 0 ? (
          <ul className="dash-inbox">
            {shownHomework.map((item) => (
              <li key={item.key}>
                <span>{item.title}</span>
                <small>
                  {[item.reviewed ? "переглянуто" : "нова", item.meta]
                    .filter(Boolean)
                    .join(" · ")}
                </small>
              </li>
            ))}
          </ul>
        ) : (
          <p className="dash-empty">
            На платформі ще немає зданих домашніх робіт.
          </p>
        )}
        {!inboxLoading && !inboxError && shownWriting.length > 0 ? (
          <>
            <p className="dash-card-meta">Інші нові роботи</p>
            <ul className="dash-inbox">
              {shownWriting.map((item) => (
                <li key={item.key}>
                  <span>{item.title}</span>
                  {item.meta ? <small>{item.meta}</small> : null}
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {latestHomework ? (
          <p className="dash-card-copy">
            Останнє домашнє в курсі: HW {latestHomework.id} · {latestHomework.title}
          </p>
        ) : null}
        <div className="dash-card-actions">
          <Link className="action-btn primary" to="/admin/submissions">
            Відкрити роботи
          </Link>
          {latestHomework ? (
            <Link
              className="action-btn secondary"
              to={homeworkHref(latestHomework)}
            >
              Відкрити HW {latestHomework.id}
            </Link>
          ) : null}
        </div>
      </section>

      <section className="panel dash-continue" aria-labelledby="teacher-analyses-heading">
        <p className="dash-card-kicker">Аналізи</p>
        <h2 id="teacher-analyses-heading">
          {readyAnalyses.length > 0
            ? `${readyAnalyses.length} готових аналізів`
            : "Аналізів поки немає"}
        </h2>
        <p className="dash-card-copy">
          Короткий підсумок після уроку: що вже вміє учень, де ще дірки, і що
          взяти на наступний раз.
        </p>
        {readyAnalyses.length > 0 ? (
          <ul className="dash-analysis-list">
            {readyAnalyses.map((analysis) => (
              <li key={analysis.id}>
                <Link to={`/admin/analyses/${analysis.id}`}>
                  Урок {analysis.id} · {analysis.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="dash-empty">Готових аналізів уроків ще немає.</p>
        )}
        <div className="dash-card-actions">
          <Link className="action-btn primary" to="/admin/analyses">
            Усі аналізи
          </Link>
        </div>
      </section>

      <section className="panel dash-continue" aria-labelledby="teacher-progress-heading">
        <p className="dash-card-kicker">Прогрес кожного учня</p>
        <h2 id="teacher-progress-heading">
          {profilesLoading || inboxLoading || words === null
            ? "Завантаження…"
            : cabinetStudents.length > 0
              ? `${cabinetStudents.length} ${
                  cabinetStudents.length === 1 ? "учень" : "учнів"
                }`
              : "Учнів поки немає"}
        </h2>
        {profilesError ? <p className="dash-empty">{profilesError}</p> : null}
        {profilesLoading || inboxLoading || words === null ? (
          <p className="dash-card-copy">Збираю відомі дані учнів…</p>
        ) : cabinetStudents.length > 0 ? (
          <ul className="dash-progress-list">
            {cabinetStudents.map((student) => {
              const scheduleRows = lessonSchedule.filter((entry) =>
                scheduleBelongsToStudent(entry.student, student),
              );
              const latestScheduled = latestHeldScheduleEntry(scheduleRows);
              const scheduledAnalysisReady = latestScheduled
                ? readyAnalyses.some(
                    (analysis) => analysis.id === latestScheduled.lessonId,
                  )
                : false;
              const unlockedWithAnalysis =
                student.unlockedLessons === null
                  ? []
                  : student.unlockedLessons.filter((id) =>
                      readyAnalyses.some((analysis) => analysis.id === id),
                    );

              return (
                <li key={student.key} className="dash-progress-card">
                  <h3>{student.name}</h3>
                  <p className="dash-progress-email">{student.email}</p>
                  <dl className="dash-progress-facts">
                    <div>
                      <dt>Пошта</dt>
                      <dd>{student.email}</dd>
                    </div>
                    <div>
                      <dt>Статус</dt>
                      <dd>
                        {student.isActive === null
                          ? "невідомо"
                          : student.isActive
                            ? "активний"
                            : "неактивний"}
                      </dd>
                    </div>
                    <div>
                      <dt>Відкриті уроки</dt>
                      <dd>
                        {student.unlockedLessons === null
                          ? "невідомо"
                          : student.unlockedLessons.length > 0
                            ? formatLessonIds(student.unlockedLessons)
                            : "немає відкритих уроків"}
                      </dd>
                    </div>
                    <div>
                      <dt>Урок у графіку</dt>
                      <dd>
                        {latestScheduled
                          ? `${latestScheduled.date} · урок ${latestScheduled.lessonId}${
                              lessonTitle(latestScheduled.lessonId)
                                ? ` · ${lessonTitle(latestScheduled.lessonId)}`
                                : latestScheduled.title
                                  ? ` · ${latestScheduled.title}`
                                  : ""
                            }`
                          : "дати ще немає"}
                      </dd>
                    </div>
                    <div>
                      <dt>Здані домашні</dt>
                      <dd>
                        {inboxError
                          ? "невідомо"
                          : student.homeworkIds.length > 0
                            ? `${formatLessonIds(student.homeworkIds)}${
                                student.homeworkNewCount > 0
                                  ? ` · ${student.homeworkNewCount} нових`
                                  : ""
                              }`
                            : "здач на платформі немає"}
                      </dd>
                    </div>
                    <div>
                      <dt>Слова учня</dt>
                      <dd>
                        {student.vocabCount === null
                          ? "невідомо"
                          : student.vocabCount > 0
                            ? `${student.vocabCount} ${
                                student.vocabCount === 1 ? "слово" : "слів"
                              }`
                            : "слів на платформі немає"}
                      </dd>
                    </div>
                    <div>
                      <dt>Аналіз уроку з графіка</dt>
                      <dd>
                        {latestScheduled
                          ? scheduledAnalysisReady
                            ? `готовий для уроку ${latestScheduled.lessonId}`
                            : `ще немає для уроку ${latestScheduled.lessonId}`
                          : "немає дати уроку"}
                      </dd>
                    </div>
                    <div>
                      <dt>Аналізи відкритих уроків</dt>
                      <dd>
                        {student.unlockedLessons === null
                          ? "невідомо"
                          : unlockedWithAnalysis.length > 0
                            ? formatLessonIds(unlockedWithAnalysis)
                            : "серед відкритих уроків готових аналізів немає"}
                      </dd>
                    </div>
                    {student.writingCount > 0 ? (
                      <div>
                        <dt>Інші роботи</dt>
                        <dd>{student.writingCount} writing</dd>
                      </div>
                    ) : null}
                  </dl>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="dash-empty">
            У профілях учнів ще немає підтвердженої пошти. Ім’я без email не
            стає окремим учнем.
          </p>
        )}
        <div className="dash-card-actions">
          <Link className="action-btn primary" to="/vocab">
            Слова учнів
          </Link>
          <Link className="action-btn secondary" to="/lessons">
            Уроки
          </Link>
        </div>
      </section>

      <section className="dash-continue panel" aria-labelledby="dash-continue-title">
        <p className="dash-card-kicker">Поточний урок</p>
        {latestLesson ? (
          <>
            <h2 id="dash-continue-title">{latestLesson.title}</h2>
            <p className="dash-card-meta">
              Урок {latestLesson.id} · {latestLesson.topic}
            </p>
            <p className="dash-card-copy">{latestLesson.description}</p>
            <div className="dash-card-actions">
              <Link className="action-btn primary" to={latestLesson.lessonPath}>
                Відкрити урок
              </Link>
              {"homeworkPath" in latestLesson && latestLesson.homeworkPath ? (
                <Link className="action-btn secondary" to={latestLesson.homeworkPath}>
                  Домашнє до уроку
                </Link>
              ) : null}
            </div>
          </>
        ) : (
          <p className="dash-empty">Уроків поки немає.</p>
        )}
      </section>

      <section className="dash-actions" aria-label="Швидкі дії вчителя">
        <Link className="dash-action" to="/admin/submissions">
          Роботи учнів
        </Link>
        <Link className="dash-action" to="/admin/analyses">
          Аналізи уроків
        </Link>
        <Link className="dash-action" to="/vocab">
          Словник учня
        </Link>
        <Link className="dash-action" to="/lessons">
          Уроки
        </Link>
        <Link className="dash-action" to="/homework">
          Домашнє
        </Link>
        <Link className="dash-action" to="/review">
          Повторення
        </Link>
        <Link className="dash-action" to="/">
          Roadmap
        </Link>
      </section>
    </div>
  );
}

export default function Home() {
  const { user, loading, displayName, isTeacher, access } = useAuth();
  const [ownWordCount, setOwnWordCount] = useState<number | null>(null);
  const visibleLessons = useMemo(
    () => lessons.filter((lesson) => canAccessLesson(lesson.id, access)),
    [access],
  );
  const latestLesson = useMemo(
    () => [...visibleLessons].reverse().find((lesson) => !lesson.practiceOnly),
    [visibleLessons],
  );
  const latestHomework = homeworkByLesson.find((item) =>
    canAccessLesson(item.id.match(/^(\d+)/)?.[1] ?? item.id, access),
  );
  const lessonCount = visibleLessons.filter((lesson) => !lesson.practiceOnly).length;
  const dictionarySize = useMemo(() => courseVocabCount(), []);

  useEffect(() => {
    if (!user || loading || isTeacher) return;
    return subscribeStudentVocab(user, isTeacher, (words) => {
      setOwnWordCount(words.length);
    });
  }, [user, loading, isTeacher]);

  if (!loading && user && isTeacher) {
    return (
      <TeacherCabinet
        displayName={displayName}
        latestLesson={latestLesson}
        latestHomework={latestHomework}
      />
    );
  }

  return (
    <div className="page-shell dash dash--student">
      <section className="student-cubes" aria-label="Кабінет учня">
        <article className="student-cube student-cube--welcome">
          <p className="dash-kicker">Навчальна платформа</p>
          <h1>
            {user ? `Привіт, ${displayName}` : "Кабінет учня"}
          </h1>
          <div className="student-cube-scroll">
            <p>
              {user
                ? "Продовжуй урок, повтори слова або відкрий домашнє — все в одному місці."
                : "Увійди, щоб відкрити свої уроки, домашнє і слова на платформі."}
            </p>
          </div>
          {!user ? (
            <div className="dash-card-actions">
              <Link className="action-btn primary" to="/login">
                Увійти
              </Link>
            </div>
          ) : null}
        </article>

        <article className="student-cube" aria-labelledby="dash-continue-title">
          <p className="dash-card-kicker">Продовжити навчання</p>
          {latestLesson ? (
            <>
              <h2 id="dash-continue-title">{latestLesson.title}</h2>
              <p className="dash-card-meta">
                Урок {latestLesson.id} · {latestLesson.topic}
              </p>
              <div className="student-cube-scroll">
                <p className="dash-card-copy">{latestLesson.description}</p>
              </div>
              <div className="dash-card-actions">
                <Link className="action-btn primary" to={latestLesson.lessonPath}>
                  Відкрити урок
                </Link>
                {latestLesson.homeworkPath ? (
                  <Link className="action-btn secondary" to={latestLesson.homeworkPath}>
                    Домашнє
                  </Link>
                ) : null}
              </div>
            </>
          ) : (
            <>
              <h2 id="dash-continue-title">Продовжити навчання</h2>
              <div className="student-cube-scroll">
                <p className="dash-empty">Уроків поки немає.</p>
              </div>
            </>
          )}
        </article>

        <article className="student-cube">
          <p className="dash-card-kicker">Домашнє</p>
          <h2>Остання домашня в курсі</h2>
          {latestHomework ? (
            <>
              <p className="dash-card-meta">
                Lesson {latestHomework.id} · {latestHomework.title}
              </p>
              <div className="student-cube-scroll">
                <ul className="dash-card-copy dash-task-list">
                  {latestHomework.tasks
                    .filter(
                      (task): task is { type: "text"; text: string } =>
                        task.type === "text" && "text" in task,
                    )
                    .map((task) => (
                      <li key={task.text}>{task.text}</li>
                    ))}
                </ul>
              </div>
              <div className="dash-card-actions">
                <Link className="action-btn primary" to={homeworkHref(latestHomework)}>
                  Відкрити HW {latestHomework.id}
                </Link>
              </div>
            </>
          ) : (
            <div className="student-cube-scroll">
              <p className="dash-empty">Домашніх завдань поки немає.</p>
            </div>
          )}
        </article>

        <article className="student-cube">
          <p className="dash-card-kicker">Словник</p>
          <h2>Слова для повторення</h2>
          <div className="student-cube-scroll">
            {user ? (
              ownWordCount === null ? (
                <p className="dash-card-copy">Завантаження слів…</p>
              ) : ownWordCount > 0 ? (
                <p className="dash-card-copy">
                  На платформі збережено {ownWordCount}{" "}
                  {ownWordCount === 1 ? "слово" : "слів"}.
                </p>
              ) : (
                <p className="dash-empty">
                  Ще немає збережених слів. Додай перше у вкладці «Мої слова».
                </p>
              )
            ) : (
              <p className="dash-empty">
                Увійди, щоб бачити свої слова на платформі. Без входу доступний словник
                курсу ({dictionarySize} одиниць).
              </p>
            )}
          </div>
          <div className="dash-card-actions">
            <Link className="action-btn primary" to="/vocab">
              Повторити слова
            </Link>
            {!user ? (
              <Link className="action-btn secondary" to="/login">
                Увійти
              </Link>
            ) : null}
          </div>
        </article>

        <article className="student-cube">
          <p className="dash-card-kicker">Прогрес</p>
          <h2>Уроки в курсі</h2>
          <div className="student-cube-scroll">
            <p className="dash-card-copy">
              Зараз у програмі {lessonCount} уроків. Відміток «пройдено» ще немає —
              тому тут немає вигаданого відсотка.
            </p>
          </div>
          <div className="dash-card-actions">
            <Link className="action-btn secondary" to="/lessons">
              Усі уроки
            </Link>
          </div>
        </article>
      </section>

      <section className="student-cubes student-cubes--actions" aria-label="Швидкі дії">
        <Link className="student-cube student-cube--action" to="/lessons">
          Уроки
        </Link>
        <Link className="student-cube student-cube--action" to="/trainer">
          Тренажер
        </Link>
        <Link className="student-cube student-cube--action" to="/vocab">
          Словник
        </Link>
        <Link className="student-cube student-cube--action" to="/homework">
          Домашнє
        </Link>
        <Link className="student-cube student-cube--action" to="/review">
          Повторення
        </Link>
        <Link className="student-cube student-cube--action" to="/">
          Roadmap
        </Link>
      </section>
    </div>
  );
}
