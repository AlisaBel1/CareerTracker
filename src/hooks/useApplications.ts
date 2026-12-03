import { useCallback, useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { readJSON, remove, writeJSON } from "@/lib/storage";
import type { Application, ApplicationInput } from "@/types/application";

const GUEST_KEY = "guest_applications"; // old key, kept so existing guest data still loads

// Firestore doesn't accept undefined, so optional fields are stored as null
function clean(input: Partial<ApplicationInput>) {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    out[key] = value === undefined || value === "" ? null : value;
  }
  return out;
}

const byDateDesc = (a: Application, b: Application) => b.submissionDate.localeCompare(a.submissionDate);

/**
 * Applications for the current session.
 * userId set -> Firestore (live updates), userId null -> localStorage (guest mode).
 */
export function useApplications(userId: string | null) {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // guest mode
  useEffect(() => {
    if (userId) return;
    setApplications(readJSON<Application[]>(GUEST_KEY, []).sort(byDateDesc));
    setIsLoading(false);
  }, [userId]);

  // signed in: move guest data into the account once, then subscribe
  useEffect(() => {
    if (!userId) return;
    setIsLoading(true);

    const guestApps = readJSON<Application[]>(GUEST_KEY, []);
    if (guestApps.length > 0) {
      const batch = writeBatch(db);
      for (const { id: _id, ...rest } of guestApps) {
        batch.set(doc(collection(db, "applications")), {
          ...clean(rest),
          userId,
          createdAt: serverTimestamp(),
        });
      }
      batch
        .commit()
        .then(() => remove(GUEST_KEY))
        .catch((err) => console.error("Could not move guest applications", err));
    }

    const q = query(
      collection(db, "applications"),
      where("userId", "==", userId),
      orderBy("submissionDate", "desc"),
    );

    return onSnapshot(
      q,
      (snap) => {
        setApplications(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Application));
        setError(null);
        setIsLoading(false);
      },
      (err) => {
        console.error(err);
        setError("Couldn't load your applications. Check your connection and reload the page.");
        setIsLoading(false);
      },
    );
  }, [userId]);

  const saveGuest = useCallback((next: Application[]) => {
    const sorted = [...next].sort(byDateDesc);
    setApplications(sorted);
    writeJSON(GUEST_KEY, sorted);
  }, []);

  const addApplication = useCallback(
    async (input: ApplicationInput) => {
      if (!userId) {
        saveGuest([...applications, { ...input, id: `guest_${crypto.randomUUID()}` }]);
        return;
      }
      await addDoc(collection(db, "applications"), {
        ...clean(input),
        userId,
        createdAt: serverTimestamp(),
      });
    },
    [userId, applications, saveGuest],
  );

  const updateApplication = useCallback(
    async (id: string, changes: Partial<ApplicationInput>) => {
      if (!userId) {
        saveGuest(applications.map((a) => (a.id === id ? { ...a, ...changes } : a)));
        return;
      }
      await updateDoc(doc(db, "applications", id), {
        ...clean(changes),
        updatedAt: serverTimestamp(),
      });
    },
    [userId, applications, saveGuest],
  );

  const deleteApplication = useCallback(
    async (id: string) => {
      if (!userId) {
        saveGuest(applications.filter((a) => a.id !== id));
        return;
      }
      await deleteDoc(doc(db, "applications", id));
    },
    [userId, applications, saveGuest],
  );

  return { applications, isLoading, error, addApplication, updateApplication, deleteApplication };
}
