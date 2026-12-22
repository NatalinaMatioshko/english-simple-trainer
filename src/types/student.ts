export type StudentProfile = {
  uid: string;
  name: string;
  email: string;
  isActive: boolean;
  unlockedLessons: string[];
};

export type StudentAccess =
  | { status: "guest" }
  | { status: "teacher" }
  | { status: "active"; student: StudentProfile }
  | { status: "blocked"; reason: "missing" | "inactive" | "error" };
