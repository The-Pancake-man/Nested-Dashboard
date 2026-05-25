import { Route, Routes } from "react-router";
import RequireAuth from "./components/RequireAuth.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import DashboardLayout from "./pages/DashboardLayout.jsx";
import DashboardHome from "./pages/dashboard/DashboardHome.jsx";
import Profile from "./pages/dashboard/Profile.jsx";
import Settings from "./pages/dashboard/Settings.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="app">
      <SiteHeader />

      <main className="page">
        <Routes>
          {/* TODO: / */}
          <Route path="/" element={<Home />} />
          {/* TODO: /login */}
          <Route path="/login" element={<Login />} />
          {/* TODO: protected /dashboard parent route */}
          <Route
              path="/dashboard"
              element={
                <RequireAuth>
                  <DashboardLayout />
                </RequireAuth>
              }
          >
            <Route index element={<DashboardHome />} />
            <Route path = "profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          {/* TODO: 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}