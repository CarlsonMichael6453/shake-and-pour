import { BrowserRouter, Route, Routes } from "react-router-dom";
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

const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter
        basename={basename}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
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
