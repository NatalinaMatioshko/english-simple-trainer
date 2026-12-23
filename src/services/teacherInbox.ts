import { collection, getDocs, query } from "firebase/firestore";
import { db } from "../firebase";

export type TeacherInboxItem = {
  key: string;
  source: "homework" | "writing";
  title: string;
  meta: string;
  reviewed: boolean;
  sortMs: number;
  studentName: string;
  ownerUid: string;
  ownerEmail: string;
  lessonId: string;
  quizScore: number | null;
};

export type TeacherInboxSummary = {
  items: TeacherInboxItem[];
  newCount: number;
  homeworkDenied: boolean;
  writingDenied: boolean;
};

function timestampToMs(value: unknown): number {
  if (
    value &&
    typeof value === "object" &&
    "seconds" in value &&
    typeof (value as { seconds: unknown }).seconds === "number"
  ) {
    return (value as { seconds: number }).seconds * 1000;
  }
  if (typeof value === "string") {
    const ms = Date.parse(value);
    return Number.isNaN(ms) ? 0 : ms;
  }
  return 0;
}

function formatMs(ms: number): string | null {
  if (!ms) return null;
  return new Date(ms).toLocaleString();
}

function readOwnerEmail(data: Record<string, unknown>): string {
  for (const key of ["ownerEmail", "studentEmail", "email", "userEmail"]) {
    const value = data[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

export async function fetchTeacherInbox(): Promise<TeacherInboxSummary> {
  const items: TeacherInboxItem[] = [];
  let homeworkDenied = false;
  let writingDenied = false;

  try {
    const hwSnap = await getDocs(query(collection(db, "homeworkAnswers")));
    for (const docSnap of hwSnap.docs) {
      const d = docSnap.data();
      const sortMs = timestampToMs(d.createdAt);
      const lessonId = String(d.lessonId ?? "");
      const studentName = String(d.studentName || "Учень").trim() || "Учень";
      const quizScore =
        typeof d.quizScore === "number" && Number.isFinite(d.quizScore)
          ? d.quizScore
          : null;
      items.push({
        key: `hw-${docSnap.id}`,
        source: "homework",
        title: `${studentName} — HW ${lessonId || "?"}`,
        meta: [
          formatMs(sortMs),
          d.quizDone ? "quiz done" : null,
          quizScore !== null ? `бал ${quizScore}` : null,
        ]
          .filter(Boolean)
          .join(" · "),
        reviewed: Boolean(d.reviewed),
        sortMs,
        studentName,
        ownerUid: String(d.ownerUid ?? "").trim(),
        ownerEmail: readOwnerEmail(d as Record<string, unknown>),
        lessonId,
        quizScore,
      });
    }
  } catch {
    homeworkDenied = true;
  }

  try {
    const writingSnap = await getDocs(
      query(collection(db, "writingSubmissions")),
    );
    for (const docSnap of writingSnap.docs) {
      const d = docSnap.data();
      const sortMs =
        timestampToMs(d.serverCreatedAt) || timestampToMs(d.createdAt);
      const page =
        d.page === "self-study"
          ? "Self-study"
          : d.page === "about-me"
            ? "About me"
            : "Writing";
      const studentName = String(d.name || "Учень").trim() || "Учень";
      items.push({
        key: `wr-${docSnap.id}`,
        source: "writing",
        title: `${studentName} — ${page}`,
        meta: formatMs(sortMs) ?? "",
        reviewed: Boolean(d.reviewed),
        sortMs,
        studentName,
        ownerUid: String(d.ownerUid ?? "").trim(),
        ownerEmail: readOwnerEmail(d as Record<string, unknown>),
        lessonId: String(d.page ?? "").trim(),
        quizScore: null,
      });
    }
  } catch {
    writingDenied = true;
  }

  items.sort((a, b) => b.sortMs - a.sortMs);
  return {
    items,
    newCount: items.filter((item) => !item.reviewed).length,
    homeworkDenied,
    writingDenied,
  };
}
