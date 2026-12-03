import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider, useSession } from "@/lib/session";
import { PageLoader } from "@/components/PageLoader";
import NotFound from "@/pages/NotFound";

// landing pulls in three.js for the gradient, no reason to load it once you're in the app
const Landing = lazy(() => import("@/pages/Landing"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const SignIn = lazy(() => import("@/pages/SignIn"));

function Home() {
  const { session } = useSession();
  if (session.status === "loading") return <PageLoader />;
  if (session.status === "signed-out") return <Landing />;
  return <Dashboard />;
}

function SignInRoute() {
  const { session } = useSession();
  if (session.status === "loading") return <PageLoader />;
  if (session.status === "user") return <Navigate to="/" replace />;
  return <SignIn />;
}

export default function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignInRoute />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      <Toaster />
    </SessionProvider>
  );
}
