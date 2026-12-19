import { Navigate, Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import LogActivityPage from "./pages/LogActivityPage";


const comingSoon = [
  { path: "/activities", title: "Activities" },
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
        {comingSoon.map(({ path, title }) => (
      <Route key={path} path={path} element={<ComingSoonPage title={title} />} />
        ))}
      </Route>
      <Route path="/log-activity" element={<LogActivityPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;