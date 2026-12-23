import { describe, expect, it } from "vitest";
import {
  groupLessonScheduleByMonth,
  latestHeldScheduleEntry,
  lessonSchedule,
  parseScheduleMonth,
} from "./lessonSchedule";

describe("groupLessonScheduleByMonth", () => {
  it("parses stored dates like 14. 12 and 7. 12", () => {
    expect(parseScheduleMonth("14. 12")).toBe(12);
    expect(parseScheduleMonth("7. 12")).toBe(12);
    expect(parseScheduleMonth("30. 11")).toBe(11);
    expect(parseScheduleMonth("")).toBeNull();
  });

  it("groups the teacher schedule newest month first", () => {
    const groups = groupLessonScheduleByMonth(lessonSchedule);

    expect(groups.map((group) => group.label)).toEqual([
      "Грудень",
      "Листопад",
      "Жовтень",
      "Вересень",
      "Серпень",
      "Липень",
      "Червень",
    ]);
    expect(groups[0]?.entries.map((entry) => entry.lessonId)).toEqual([
      "67",
      "66",
      "65",
      "64",
      "63",
      "62",
      "61",
    ]);
    expect(groups[0]?.entries.map((entry) => entry.date)).toEqual([
      "28. 12",
      "25. 12",
      "21. 12",
      "18. 12",
      "14. 12",
      "7. 12",
      "4. 12",
    ]);
    expect(groups[1]?.entries.map((entry) => entry.date)).toEqual([
      "27. 11",
      "23. 11",
      "20. 11",
      "16. 11",
      "13. 11",
      "9. 11",
      "6. 11",
      "2. 11",
    ]);
    expect(groups.at(-1)?.entries.at(-1)).toMatchObject({
      lessonId: "15",
      date: "12. 06",
    });
    expect(groups.flatMap((group) => group.entries)).toEqual(lessonSchedule);
  });

  it("anchors numbering on 21. 12 = 65 and skips cancelled days", () => {
    const byDate = Object.fromEntries(
      lessonSchedule.map((entry) => [entry.date, entry.lessonId]),
    );

    expect(byDate["21. 12"]).toBe("65");
    expect(byDate["18. 12"]).toBe("64");
    expect(byDate["14. 12"]).toBe("63");
    expect(byDate["27. 11"]).toBe("60");
    expect(byDate["23. 11"]).toBe("59");
    expect(byDate["12. 06"]).toBe("15");
    expect(lessonSchedule.some((entry) => entry.date === "11. 12")).toBe(false);
    expect(lessonSchedule.some((entry) => entry.date === "30. 11")).toBe(false);
    expect(lessonSchedule.some((entry) => entry.date === "5. 06")).toBe(false);
  });

  it("keeps 25. 12 and 28. 12 as planned catalog lessons", () => {
    expect(lessonSchedule.find((entry) => entry.date === "25. 12")).toMatchObject({
      lessonId: "66",
      planned: true,
    });
    expect(lessonSchedule.find((entry) => entry.date === "28. 12")).toMatchObject({
      lessonId: "67",
      planned: true,
    });
  });

  it("uses the latest held lesson for progress, not a planned row", () => {
    expect(latestHeldScheduleEntry(lessonSchedule)).toMatchObject({
      lessonId: "65",
      date: "21. 12",
    });
  });
});
