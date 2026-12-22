import { describe, expect, it } from "vitest";
import type { TeacherInboxItem, TeacherInboxSummary } from "../services/teacherInbox";
import type { StudentProfile } from "../types/student";
import type { CustomVocabWord } from "./customVocab";
import {
  buildCabinetStudents,
  scheduleBelongsToStudent,
} from "./cabinetStudents";

const studentEmail = "petro.student@example.com";
const teacherEmail = "teacher@example.com";

function profile(overrides: Partial<StudentProfile> = {}): StudentProfile {
  return {
    uid: "student-uid",
    name: "Петро",
    email: studentEmail,
    isActive: true,
    unlockedLessons: [],
    ...overrides,
  };
}

function homework(
  overrides: Partial<TeacherInboxItem> & Pick<TeacherInboxItem, "studentName" | "lessonId">,
): TeacherInboxItem {
  return {
    key: `hw-${overrides.lessonId}-${overrides.studentName}`,
    source: "homework",
    title: `${overrides.studentName} — HW ${overrides.lessonId}`,
    meta: "",
    reviewed: true,
    sortMs: 1,
    ownerUid: "",
    ownerEmail: "",
    quizScore: null,
    ...overrides,
  };
}

function inbox(items: TeacherInboxItem[]): TeacherInboxSummary {
  return {
    items,
    newCount: items.filter((item) => !item.reviewed).length,
    homeworkDenied: false,
    writingDenied: false,
  };
}

describe("buildCabinetStudents", () => {
  it("keeps one student when homework uses many display names", () => {
    const students = buildCabinetStudents(
      [profile()],
      inbox([
        homework({ studentName: "Учень", lessonId: "17" }),
        homework({ studentName: "dsf", lessonId: "29-rest" }),
        homework({ studentName: "ghjfghj", lessonId: "31" }),
        homework({
          studentName: "Petro",
          lessonId: "29",
          ownerUid: "student-uid",
        }),
        homework({
          studentName: "Petro",
          lessonId: "30",
          ownerUid: "student-uid",
        }),
        homework({ studentName: "Petruha", lessonId: "30-reflect" }),
        homework({
          studentName: "sdfsdgf sdgsdgsf",
          lessonId: "27",
        }),
      ]),
      [
        {
          id: "w1",
          en: "hello",
          ua: "привіт",
          ownerName: "Петро",
          ownerUid: "student-uid",
        } satisfies CustomVocabWord,
      ],
      { teacherEmail, teacherUid: "teacher-uid" },
    );

    expect(students).toHaveLength(1);
    expect(students[0]?.email).toBe(studentEmail);
    expect(students[0]?.name).toBe("Петро");
    expect(students[0]?.homeworkIds).toEqual(["29", "30"]);
    expect(students[0]?.vocabCount).toBe(1);
    expect(students.map((student) => student.name)).toEqual(["Петро"]);
  });

  it("merges profiles that share one email even when names differ", () => {
    const students = buildCabinetStudents(
      [
        profile({ uid: "uid-a", name: "Петро" }),
        profile({ uid: "uid-b", name: "Petro", unlockedLessons: ["65"] }),
      ],
      inbox([
        homework({
          studentName: "Petruha",
          lessonId: "37",
          ownerUid: "uid-b",
        }),
      ]),
      [],
    );

    expect(students).toHaveLength(1);
    expect(students[0]?.email).toBe(studentEmail);
    expect(students[0]?.uids).toEqual(["uid-a", "uid-b"]);
    expect(students[0]?.homeworkIds).toEqual(["37"]);
    expect(students[0]?.unlockedLessons).toEqual(["65"]);
  });

  it("does not create students from name-only records or the schedule name", () => {
    const students = buildCabinetStudents(
      [profile()],
      inbox([
        homework({ studentName: "dsf", lessonId: "29-rest" }),
        homework({ studentName: "ghjfghj", lessonId: "31" }),
      ]),
      [
        {
          id: "w2",
          en: "cat",
          ua: "кіт",
          ownerName: "Petro",
        },
      ],
    );

    expect(students).toHaveLength(1);
    expect(students[0]?.homeworkIds).toEqual([]);
    expect(students[0]?.vocabCount).toBe(0);
    expect(scheduleBelongsToStudent("Петро", students[0]!)).toBe(true);
    expect(scheduleBelongsToStudent("Petro", students[0]!)).toBe(false);
  });

  it("does not treat the teacher as a student", () => {
    const students = buildCabinetStudents(
      [
        profile(),
        profile({
          uid: "teacher-uid",
          name: "Teacher",
          email: teacherEmail,
        }),
      ],
      inbox([
        homework({
          studentName: "Teacher",
          lessonId: "12",
          ownerUid: "teacher-uid",
          ownerEmail: teacherEmail,
        }),
      ]),
      [],
      { teacherEmail, teacherUid: "teacher-uid" },
    );

    expect(students).toHaveLength(1);
    expect(students[0]?.email).toBe(studentEmail);
    expect(students[0]?.homeworkIds).toEqual([]);
  });

  it("groups a submission by email stored on the record", () => {
    const students = buildCabinetStudents(
      [profile()],
      inbox([
        homework({
          studentName: "Petro",
          lessonId: "45",
          ownerEmail: "Petro.Student@example.com",
        }),
      ]),
      [],
    );

    expect(students).toHaveLength(1);
    expect(students[0]?.homeworkIds).toEqual(["45"]);
  });
});
