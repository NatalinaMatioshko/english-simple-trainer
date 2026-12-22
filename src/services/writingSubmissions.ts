import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import type { WritingSubmission } from "../components/AboutMePage/types";

const COLLECTION_NAME = "writingSubmissions";

export const saveAboutMeSubmission = async (payload: WritingSubmission) => {
  const ownerUid = auth.currentUser?.uid;
  if (!ownerUid) {
    throw new Error("Sign in to save writing.");
  }

  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    ...payload,
    ownerUid,
    serverCreatedAt: serverTimestamp(),
  });

  return docRef.id;
};
