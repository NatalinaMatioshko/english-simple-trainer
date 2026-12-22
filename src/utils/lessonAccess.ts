import type { StudentAccess } from "../types/student";

const PUBLIC_PATHS = new Set(["/", "/login", "/roadmap"]);

/**
 * Playwright smoke runs logged-out with demo Firebase keys.
 * Production and unit tests leave this unset, so guests stay locked out.
 */
export function isE2eOpenAccess(): boolean {
  return import.meta.env.VITE_E2E_OPEN_LESSONS === "true";
}

export function lessonIdFromPath(pathname: string): string | null {
  const contentLesson = pathname.match(/^\/lessons\/([^/]+)$/);
  if (contentLesson) return contentLesson[1];

  const legacyLesson = pathname.match(/^\/lesson-(\d+)/);
  if (legacyLesson) return legacyLesson[1];

  const legacyHw = pathname.match(/^\/hw-(\d+)/);
  if (legacyHw) return legacyHw[1];

  const homework = pathname.match(/^\/homework\/([^/]+)$/);
  if (homework) {
    const numeric = homework[1].match(/^(\d+)/);
    return numeric ? numeric[1] : homework[1];
  }

  return null;
}

export function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.has(pathname);
}

export function isLessonCatalogPath(pathname: string): boolean {
  return pathname === "/lessons" || pathname === "/homework";
}

export function canAccessLesson(
  lessonId: string,
  access: StudentAccess,
): boolean {
  if (isE2eOpenAccess()) return true;
  if (access.status === "teacher") return true;
  if (access.status !== "active") return false;
  if (lessonId === "practice" || lessonId === "about-me") return true;
  return access.student.unlockedLessons.includes(lessonId);
}

export function canUseStudentTools(access: StudentAccess): boolean {
  if (isE2eOpenAccess()) return true;
  return access.status === "teacher" || access.status === "active";
}

export type AccessDecision =
  | { type: "allow" }
  | { type: "redirect"; to: string }
  | { type: "blocked" };

export function resolvePathAccess(
  pathname: string,
  access: StudentAccess,
): AccessDecision {
  if (isE2eOpenAccess()) return { type: "allow" };
  if (isPublicPath(pathname)) return { type: "allow" };

  if (access.status === "guest") {
    return { type: "redirect", to: "/login" };
  }

  if (access.status === "blocked") {
    if (pathname === "/cabinet") return { type: "blocked" };
    return { type: "redirect", to: "/cabinet" };
  }

  if (access.status === "teacher") return { type: "allow" };

  const lessonId = lessonIdFromPath(pathname);
  if (lessonId && !canAccessLesson(lessonId, access)) {
    return { type: "redirect", to: "/" };
  }

  return { type: "allow" };
}
