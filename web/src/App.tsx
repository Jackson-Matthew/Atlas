import { Navigate, Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout";
import ActivitiesPage from "./pages/ActivitiesPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import DashboardPage from "./pages/DashboardPage";
import DownloadPage from "./pages/DownloadPage";
import ExplorePage from "./pages/ExplorePage";
import LandingPage from "./pages/LandingPage";
import LogActivityPage from "./pages/LogActivityPage";
import LoginPage from "./pages/LoginPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import SignupPage from "./pages/SignupPage";
import SubscriptionsPage from "./pages/SubscriptionsPage";
import TermsAndConditionsPage from "./pages/TermsAndConditionsPage";
import ContactUsPage from "./pages/ContactUsPage";

const comingSoon = [
  { path: "/stats", title: "Stats" },
  { path: "/community", title: "Atlas community" },
  { path: "/profile", title: "My Profile" },
  { path: "/upload-activity", title: "Upload an activity" },
  { path: "/routes", title: "Recent routes" },
];

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/download" element={<DownloadPage />} />
      <Route path="/subscriptions" element={<SubscriptionsPage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
      <Route path="/terms" element={<TermsAndConditionsPage />} />
      <Route path="/contact" element={<ContactUsPage />} />
      <Route element={<AppLayout />}>
        <Route path="/dashboard/:activityId?" element={<DashboardPage />} />
        <Route path="/activities/:activityId?" element={<ActivitiesPage />} />
        <Route path="/activities/:activityId/edit" element={<LogActivityPage />} />
        <Route path="/log-activity" element={<LogActivityPage />} />
        {comingSoon.map(({ path, title }) => (
          <Route key={path} path={path} element={<ComingSoonPage title={title} />} />
        ))}
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;