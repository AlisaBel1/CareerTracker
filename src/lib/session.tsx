import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signOut as firebaseSignOut, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { readJSON, remove, writeJSON } from "@/lib/storage";

const GUEST_FLAG = "ct:guest";

type Session =
  | { status: "loading" }
  | { status: "signed-out" }
  | { status: "guest" }
  | { status: "user"; user: User };

type SessionApi = {
  session: Session;
  startGuest: () => void;
  signOut: () => Promise<void>;
};

const SessionContext = createContext<SessionApi | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  // remember guest mode across reloads, otherwise a refresh kicks you back to the landing page
  const [guest, setGuest] = useState(() => readJSON(GUEST_FLAG, false));

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const startGuest = useCallback(() => {
    writeJSON(GUEST_FLAG, true);
    setGuest(true);
  }, []);

  const signOut = useCallback(async () => {
    remove(GUEST_FLAG);
    setGuest(false);
    if (auth.currentUser) await firebaseSignOut(auth);
  }, []);

  const session: Session = useMemo(() => {
    if (user === undefined) return { status: "loading" };
    if (user) return { status: "user", user };
    if (guest) return { status: "guest" };
    return { status: "signed-out" };
  }, [user, guest]);

  const value = useMemo(() => ({ session, startGuest, signOut }), [session, startGuest, signOut]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used inside <SessionProvider>");
  return ctx;
}
