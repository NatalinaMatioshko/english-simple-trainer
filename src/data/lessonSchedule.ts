export type LessonScheduleEntry = {
  student: string;
  lessonId: string;
  date: string;
  title: string;
  planned?: boolean;
};

/**
 * Held lesson dates from the teacher, counted backward from 21. 12 = lesson 65.
 * Cancelled days do not take a lesson number.
 * 25. 12 and 28. 12 are planned catalog lessons 66 and 67.
 * Newest lesson first so the teacher cabinet shows the latest class at the top.
 */
export const lessonSchedule: LessonScheduleEntry[] = [
  { student: "Петро", lessonId: "67", date: "28. 12", title: "Goals", planned: true },
  { student: "Петро", lessonId: "66", date: "25. 12", title: "Christmas and New Year plans", planned: true },
  { student: "Петро", lessonId: "65", date: "21. 12", title: "Cozy Christmas" },
  { student: "Петро", lessonId: "64", date: "18. 12", title: "Study habits · again" },
  { student: "Петро", lessonId: "63", date: "14. 12", title: "Study habits" },
  { student: "Петро", lessonId: "62", date: "7. 12", title: "Gym · again" },
  { student: "Петро", lessonId: "61", date: "4. 12", title: "Gym" },
  { student: "Петро", lessonId: "60", date: "27. 11", title: "Hobbies" },
  { student: "Петро", lessonId: "59", date: "23. 11", title: "Family photos" },
  { student: "Петро", lessonId: "58", date: "20. 11", title: "Good places" },
  { student: "Петро", lessonId: "57", date: "16. 11", title: "You had a bad day" },
  { student: "Петро", lessonId: "56", date: "13. 11", title: "You had a bad day" },
  { student: "Петро", lessonId: "55", date: "9. 11", title: "When I was young" },
  { student: "Петро", lessonId: "54", date: "6. 11", title: "English in action · Buy travel tickets" },
  { student: "Петро", lessonId: "53", date: "2. 11", title: "How was it?" },
  { student: "Петро", lessonId: "52", date: "30. 10", title: "A good day" },
  { student: "Петро", lessonId: "51", date: "23. 10", title: "Questions · A nice place" },
  { student: "Петро", lessonId: "50", date: "19. 10", title: "English in action · Make requests" },
  { student: "Петро", lessonId: "49", date: "16. 10", title: "Review · Yesterday" },
  { student: "Петро", lessonId: "48", date: "12. 10", title: "Review · My week" },
  { student: "Петро", lessonId: "47", date: "9. 10", title: "Skills" },
  { student: "Петро", lessonId: "46", date: "5. 10", title: "Jobs around the house" },
  { student: "Петро", lessonId: "45", date: "2. 10", title: "Good and bad habits" },
  { student: "Петро", lessonId: "44", date: "28. 09", title: "Food and drink · Order in a café" },
  { student: "Петро", lessonId: "43", date: "25. 09", title: "A long journey" },
  { student: "Петро", lessonId: "42", date: "21. 09", title: "My week" },
  { student: "Петро", lessonId: "41", date: "18. 09", title: "What's the time?" },
  { student: "Петро", lessonId: "40", date: "14. 09", title: "Dos and don'ts" },
  { student: "Петро", lessonId: "39", date: "11. 09", title: "Have you got it?" },
  { student: "Петро", lessonId: "38", date: "7. 09", title: "You've got a friend" },
  { student: "Петро", lessonId: "37", date: "4. 09", title: "Present continuous · now vs every day" },
  { student: "Петро", lessonId: "36", date: "31. 08", title: "Present Simple · daily verbs" },
  { student: "Петро", lessonId: "35", date: "28. 08", title: "English in action · Directions" },
  { student: "Петро", lessonId: "34", date: "24. 08", title: "It's expensive! · Present continuous" },
  { student: "Петро", lessonId: "33", date: "21. 08", title: "Is there wifi?" },
  { student: "Петро", lessonId: "32", date: "18. 08", title: "WH-questions · was / were" },
  { student: "Петро", lessonId: "31", date: "14. 08", title: "My town" },
  { student: "Петро", lessonId: "30", date: "10. 08", title: "Check & Reflect" },
  { student: "Петро", lessonId: "29", date: "3. 08", title: "Everyday Objects · Numbers" },
  { student: "Петро", lessonId: "28", date: "31. 07", title: "Speaking · he/she/it" },
  { student: "Петро", lessonId: "27", date: "27. 07", title: "About you & your family" },
  { student: "Петро", lessonId: "26", date: "24. 07", title: "Jobs" },
  { student: "Петро", lessonId: "25", date: "20. 07", title: "Hello! Countries & Nationalities" },
  { student: "Петро", lessonId: "24", date: "17. 07", title: "Describing People" },
  { student: "Петро", lessonId: "23", date: "13. 07", title: "To be + Articles + Speaking" },
  { student: "Петро", lessonId: "22", date: "10. 07", title: "Present Simple Review + About Me" },
  { student: "Петро", lessonId: "21", date: "3. 07", title: "Can + Third Person Review" },
  { student: "Петро", lessonId: "20", date: "29. 06", title: "He / She / It + Present Simple" },
  { student: "Петро", lessonId: "19", date: "26. 06", title: "Do expressions" },
  { student: "Петро", lessonId: "18", date: "22. 06", title: "in / on / at / to" },
  { student: "Петро", lessonId: "17", date: "19. 06", title: "Present Simple + Speaking Video" },
  { student: "Петро", lessonId: "16", date: "15. 06", title: "Present Simple Practice" },
  { student: "Петро", lessonId: "15", date: "12. 06", title: "Present Simple + Adverbs of frequency" },
];

export function formatLessonScheduleLine(
  entry: LessonScheduleEntry,
  title = entry.title,
): string {
  return `${entry.student}: урок ${entry.lessonId} - ${entry.date} - ${title}`;
}

const MONTH_NAMES_UK = [
  "",
  "Січень",
  "Лютий",
  "Березень",
  "Квітень",
  "Травень",
  "Червень",
  "Липень",
  "Серпень",
  "Вересень",
  "Жовтень",
  "Листопад",
  "Грудень",
] as const;

export type LessonScheduleMonthGroup = {
  month: number;
  label: string;
  entries: LessonScheduleEntry[];
};

/** Dates are stored as "14. 12" or "7. 12". */
export function parseScheduleMonth(date: string): number | null {
  const match = date.trim().match(/^\d{1,2}\.\s*(\d{1,2})$/);
  if (!match) return null;
  const month = Number(match[1]);
  return month >= 1 && month <= 12 ? month : null;
}

export function scheduleMonthLabel(month: number): string {
  return MONTH_NAMES_UK[month] ?? "";
}

/**
 * Consecutive month groups in the same newest-first order as `lessonSchedule`.
 * Entries without a parseable month stay in their own group.
 */
export function groupLessonScheduleByMonth(
  entries: LessonScheduleEntry[],
): LessonScheduleMonthGroup[] {
  const groups: LessonScheduleMonthGroup[] = [];

  for (const entry of entries) {
    const month = parseScheduleMonth(entry.date) ?? 0;
    const last = groups[groups.length - 1];
    if (last && last.month === month) {
      last.entries.push(entry);
      continue;
    }
    groups.push({
      month,
      label: month === 0 ? "Без дати" : scheduleMonthLabel(month),
      entries: [entry],
    });
  }

  return groups;
}

/** Latest held lesson for progress. Planned future rows are ignored. */
export function latestHeldScheduleEntry(
  entries: LessonScheduleEntry[],
): LessonScheduleEntry | undefined {
  return [...entries]
    .filter((entry) => !entry.planned && Boolean(entry.date.trim()))
    .sort((a, b) => {
      const na = Number(a.lessonId);
      const nb = Number(b.lessonId);
      if (Number.isFinite(na) && Number.isFinite(nb)) return nb - na;
      return b.lessonId.localeCompare(a.lessonId, "uk");
    })[0];
}
