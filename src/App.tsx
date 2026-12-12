import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { AppStateProvider } from "./context/AppState";
import { Layout } from "./components/Layout";
import { AboutPage } from "./pages/AboutPage";
import { BarPage } from "./pages/BarPage";
import { DrinkPage } from "./pages/DrinkPage";
import { FeedbackPage } from "./pages/FeedbackPage";
import { HomePage } from "./pages/HomePage";
import { MakePage } from "./pages/MakePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProgressPage } from "./pages/ProgressPage";

// Keep the trailing slash so links home stay inside the installed app's scope
// (and the service worker's) instead of pointing one level above it.
const basename = import.meta.env.BASE_URL;

// Safety net: if the app is ever opened at its address without the final
// slash, add the slash quietly rather than showing an empty page.
if (typeof window !== "undefined" && `${window.location.pathname}/` === basename) {
  window.history.replaceState(
    window.history.state,
    "",
    `${basename}${window.location.search}${window.location.hash}`,
  );
}

/**
 * A page you open starts at the top instead of wherever the last one was
 * scrolled to. Going Back is left alone so the browser can restore your place.
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);
  return null;
}

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter
        basename={basename}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="drink/:slug" element={<DrinkPage />} />
            <Route path="make/:slug" element={<MakePage />} />
            <Route path="bar" element={<BarPage />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="feedback" element={<FeedbackPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppStateProvider>
  );
}
