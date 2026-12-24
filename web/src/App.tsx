import { Navigate, Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout";
import ActivitiesPage from "./pages/ActivitiesPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import DashboardPage from "./pages/DashboardPage";
import LandingPage from "./pages/LandingPage";
import LogActivityPage from "./pages/LogActivityPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import AboutPage from "./pages/AboutPage";
import TermsAndConditionsPage from "./pages/TermsAndConditionsPage";

const comingSoon = [
  { path: "/stats", title: "Stats" },
  { path: "/community", title: "Atlas community" },
  { path: "/profile", title: "My Profile" },
  { path: "/explore", title: "Explore nearby" },
  { path: "/upload-activity", title: "Upload an activity" },
  { path: "/routes", title: "Recent routes" },
];

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      <Route element={<AppLayout />}>
        <Route path="/dashboard/:activityId?" element={<DashboardPage />} />
        <Route path="/activities/:activityId?" element={<ActivitiesPage />} />
        <Route path="/activities/:activityId/edit" element={<LogActivityPage />} />
        <Route path="/log-activity" element={<LogActivityPage />} />
        {comingSoon.map(({ path, title }) => (
          <Route key={path} path={path} element={<ComingSoonPage title={title} />} />
        ))}
      </Route>
      <Route path="/about" element={<AboutPage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
      <Route path="/terms" element={<TermsAndConditionsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>

  );
}

export default App;
