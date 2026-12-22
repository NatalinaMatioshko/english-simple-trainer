import { collection, doc, getDoc, getDocs, query } from "firebase/firestore";
import { db } from "../firebase";
import type { StudentProfile } from "../types/student";

const COLLECTION = "students";

export function parseUnlockedLessons(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const ids = value
    .map((item) => String(item).trim())
    .filter(Boolean);
  return [...new Set(ids)];
}

export function parseStudentProfile(
  uid: string,
  data: Record<string, unknown> | undefined,
): StudentProfile | null {
  if (!data) return null;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  return {
    uid: typeof data.uid === "string" && data.uid.trim() ? data.uid.trim() : uid,
    name,
    email,
    isActive: data.isActive === true,
    unlockedLessons: parseUnlockedLessons(data.unlockedLessons),
  };
}

export async function fetchStudentProfile(
  uid: string,
): Promise<StudentProfile | null> {
  const snap = await getDoc(doc(db, COLLECTION, uid));
  if (!snap.exists()) return null;
  return parseStudentProfile(uid, snap.data() as Record<string, unknown>);
}

export async function fetchStudentProfiles(): Promise<StudentProfile[]> {
  const snap = await getDocs(query(collection(db, COLLECTION)));
  return snap.docs
    .map((docSnap) =>
      parseStudentProfile(docSnap.id, docSnap.data() as Record<string, unknown>),
    )
    .filter((item): item is StudentProfile => item !== null)
    .sort(
      (a, b) =>
        a.name.localeCompare(b.name, "uk") || a.uid.localeCompare(b.uid),
    );
}
