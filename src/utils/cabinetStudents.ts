import type { TeacherInboxItem, TeacherInboxSummary } from "../services/teacherInbox";
import type { CustomVocabWord } from "./customVocab";
import type { StudentProfile } from "../types/student";

export type CabinetStudent = {
  key: string;
  uid: string;
  uids: string[];
  name: string;
  names: string[];
  email: string;
  isActive: boolean | null;
  unlockedLessons: string[] | null;
  vocabCount: number | null;
  homeworkIds: string[];
  homeworkNewCount: number;
  writingCount: number;
};

export type CabinetIdentityOptions = {
  teacherEmail?: string;
  teacherUid?: string;
};

export function normalizeEmail(email: string | null | undefined): string {
  return (email ?? "").trim().toLowerCase();
}

export function normalizeName(name: string): string {
  return name.trim().toLocaleLowerCase("uk");
}

export function namesMatch(a: string, b: string): boolean {
  const left = normalizeName(a);
  const right = normalizeName(b);
  return Boolean(left) && left === right;
}

function sortLessonIds(ids: string[]): string[] {
  return [...new Set(ids.filter(Boolean))].sort((a, b) => {
    const na = Number(a);
    const nb = Number(b);
    if (Number.isFinite(na) && Number.isFinite(nb)) return na - nb;
    return a.localeCompare(b, "uk");
  });
}

function isTeacherIdentity(
  email: string,
  uid: string,
  options: CabinetIdentityOptions,
): boolean {
  const teacherEmail = normalizeEmail(options.teacherEmail);
  const teacherUid = (options.teacherUid ?? "").trim();
  if (teacherEmail && email && email === teacherEmail) return true;
  if (teacherUid && uid && uid === teacherUid) return true;
  return false;
}

function pickDisplayName(names: string[], email: string): string {
  const real = names.find((name) => {
    const normalized = normalizeName(name);
    return Boolean(normalized) && normalized !== "учень" && normalized !== "student";
  });
  return real || names.find((name) => name.trim()) || email;
}

function addName(student: CabinetStudent, name: string): void {
  const trimmed = name.trim();
  if (!trimmed) return;
  if (!student.names.some((existing) => namesMatch(existing, trimmed))) {
    student.names.push(trimmed);
  }
  student.name = pickDisplayName(student.names, student.email);
}

function addUid(student: CabinetStudent, uid: string): void {
  const trimmed = uid.trim();
  if (!trimmed) return;
  if (!student.uids.includes(trimmed)) student.uids.push(trimmed);
  if (!student.uid) student.uid = trimmed;
}

export function scheduleBelongsToStudent(
  scheduleName: string,
  student: { names: string[]; name: string },
): boolean {
  if (namesMatch(scheduleName, student.name)) return true;
  return student.names.some((name) => namesMatch(scheduleName, name));
}

export function buildCabinetStudents(
  profiles: StudentProfile[] | null,
  inbox: TeacherInboxSummary | null,
  words: CustomVocabWord[] | null,
  options: CabinetIdentityOptions = {},
): CabinetStudent[] {
  const students: CabinetStudent[] = [];
  const byEmail = new Map<string, CabinetStudent>();
  const emailByUid = new Map<string, string>();

  const ensureByEmail = (emailRaw: string, uid = ""): CabinetStudent | null => {
    const email = normalizeEmail(emailRaw);
    const ownerUid = uid.trim();
    if (!email) return null;
    if (isTeacherIdentity(email, ownerUid, options)) return null;

    const existing = byEmail.get(email);
    if (existing) {
      addUid(existing, ownerUid);
      if (ownerUid) emailByUid.set(ownerUid, email);
      return existing;
    }

    const created: CabinetStudent = {
      key: email,
      uid: ownerUid,
      uids: ownerUid ? [ownerUid] : [],
      name: email,
      names: [],
      email,
      isActive: null,
      unlockedLessons: null,
      vocabCount: words === null ? null : 0,
      homeworkIds: [],
      homeworkNewCount: 0,
      writingCount: 0,
    };
    students.push(created);
    byEmail.set(email, created);
    if (ownerUid) emailByUid.set(ownerUid, email);
    return created;
  };

  const resolveEmail = (emailRaw: string, uid: string): string => {
    const email = normalizeEmail(emailRaw);
    if (email) return email;
    const ownerUid = uid.trim();
    if (!ownerUid) return "";
    return emailByUid.get(ownerUid) ?? "";
  };

  if (profiles) {
    for (const profile of profiles) {
      const email = normalizeEmail(profile.email);
      const uid = profile.uid.trim();
      if (!email) continue;
      if (isTeacherIdentity(email, uid, options)) continue;
      const student = ensureByEmail(email, uid);
      if (!student) continue;
      addName(student, profile.name);
      if (student.isActive === null) {
        student.isActive = profile.isActive;
      } else if (profile.isActive) {
        student.isActive = true;
      }
      if (student.unlockedLessons === null) {
        student.unlockedLessons = [...profile.unlockedLessons];
      } else {
        student.unlockedLessons = [
          ...new Set([...student.unlockedLessons, ...profile.unlockedLessons]),
        ];
      }
    }
  }

  const attachInboxItem = (item: TeacherInboxItem): CabinetStudent | null => {
    const uid = item.ownerUid.trim();
    if (isTeacherIdentity(normalizeEmail(item.ownerEmail), uid, options)) {
      return null;
    }
    const email = resolveEmail(item.ownerEmail, uid);
    if (!email) return null;
    const student = ensureByEmail(email, uid);
    if (!student) return null;
    addName(student, item.studentName);
    return student;
  };

  if (inbox) {
    for (const item of inbox.items) {
      attachInboxItem(item);
    }
  }

  if (words) {
    for (const word of words) {
      const uid = (word.ownerUid ?? "").trim();
      const ownerEmail = word.ownerEmail ?? "";
      if (isTeacherIdentity(normalizeEmail(ownerEmail), uid, options)) continue;
      const email = resolveEmail(ownerEmail, uid);
      if (!email) continue;
      const student = ensureByEmail(email, uid);
      if (!student) continue;
      addName(student, word.ownerName ?? "");
    }
  }

  const itemBelongsToStudent = (
    item: TeacherInboxItem,
    student: CabinetStudent,
  ): boolean => {
    const uid = item.ownerUid.trim();
    if (isTeacherIdentity(normalizeEmail(item.ownerEmail), uid, options)) {
      return false;
    }
    const email = resolveEmail(item.ownerEmail, uid);
    if (email && email === student.email) return true;
    return Boolean(uid) && student.uids.includes(uid);
  };

  const vocabBelongsToStudent = (
    word: CustomVocabWord,
    student: CabinetStudent,
  ): boolean => {
    const uid = (word.ownerUid ?? "").trim();
    const ownerEmail = word.ownerEmail ?? "";
    if (isTeacherIdentity(normalizeEmail(ownerEmail), uid, options)) return false;
    const email = resolveEmail(ownerEmail, uid);
    if (email && email === student.email) return true;
    return Boolean(uid) && student.uids.includes(uid);
  };

  for (const student of students) {
    if (!student.name || student.name === student.email) {
      student.name = pickDisplayName(student.names, student.email);
    }
    if (inbox) {
      const homework = inbox.items.filter(
        (item) => item.source === "homework" && itemBelongsToStudent(item, student),
      );
      student.homeworkIds = sortLessonIds(homework.map((item) => item.lessonId));
      student.homeworkNewCount = homework.filter((item) => !item.reviewed).length;
      student.writingCount = inbox.items.filter(
        (item) => item.source === "writing" && itemBelongsToStudent(item, student),
      ).length;
    }
    if (words) {
      student.vocabCount = words.filter((word) =>
        vocabBelongsToStudent(word, student),
      ).length;
    }
  }

  return students.sort(
    (a, b) => a.name.localeCompare(b.name, "uk") || a.email.localeCompare(b.email),
  );
}
