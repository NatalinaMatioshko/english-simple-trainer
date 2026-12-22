import { describe, expect, it } from "vitest";
import {
  canAccessLesson,
  lessonIdFromPath,
  resolvePathAccess,
} from "./lessonAccess";
import type { StudentAccess } from "../types/student";

const active: StudentAccess = {
  status: "active",
  student: {
    uid: "u1",
    name: "Петро",
    email: "petro@example.com",
    isActive: true,
    unlockedLessons: ["54", "55"],
  },
};

describe("lessonIdFromPath", () => {
  it("reads ids from new and legacy lesson and homework routes", () => {
    expect(lessonIdFromPath("/lessons/54")).toBe("54");
    expect(lessonIdFromPath("/lesson-54")).toBe("54");
    expect(lessonIdFromPath("/hw-54")).toBe("54");
    expect(lessonIdFromPath("/hw-60-study")).toBe("60");
    expect(lessonIdFromPath("/homework/54")).toBe("54");
    expect(lessonIdFromPath("/lessons")).toBeNull();
  });
});

describe("canAccessLesson", () => {
  it("lets a teacher open every lesson", () => {
    expect(canAccessLesson("67", { status: "teacher" })).toBe(true);
  });

  it("lets an active student open only unlocked ids", () => {
    expect(canAccessLesson("54", active)).toBe(true);
    expect(canAccessLesson("67", active)).toBe(false);
  });
});

describe("resolvePathAccess", () => {
  it("sends guests to login except landing and login", () => {
    expect(resolvePathAccess("/", { status: "guest" })).toEqual({ type: "allow" });
    expect(resolvePathAccess("/login", { status: "guest" })).toEqual({
      type: "allow",
    });
    expect(resolvePathAccess("/lessons/54", { status: "guest" })).toEqual({
      type: "redirect",
      to: "/login",
    });
  });

  it("redirects a locked lesson to home", () => {
    expect(resolvePathAccess("/lesson-67", active)).toEqual({
      type: "redirect",
      to: "/",
    });
    expect(resolvePathAccess("/hw-54", active)).toEqual({ type: "allow" });
  });
});
