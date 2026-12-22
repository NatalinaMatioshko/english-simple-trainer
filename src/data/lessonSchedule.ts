export type LessonScheduleEntry = {
  student: string;
  lessonId: string;
  date: string;
  title: string;
};

/** Dates that were actually given for a lesson. Add a row only when the date is known. */
export const lessonSchedule: LessonScheduleEntry[] = [
  {
    student: "Петро",
    lessonId: "65",
    date: "21. 12",
    title: "Cozy Christmas",
  },
];

export function formatLessonScheduleLine(
  entry: LessonScheduleEntry,
  title = entry.title,
): string {
  return `${entry.student}: урок ${entry.lessonId} - ${entry.date} - ${title}`;
}
