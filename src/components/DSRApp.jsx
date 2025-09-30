import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Sidebar from "./Sidebar";
import Dashboard from "../pages/asm/Report";
import DSRFormContent from "./DSRFormContent";
import Partners from "./Partners";
import Activities from "./Activities";
import Reports from "./Dashboard";
import Profile from "./Profile";
import ZMDashboard from "../pages/zonalmanager/zmdashboard";
import TMDashboard from "../pages/technicalmanager/tmdashboard";
import CSEDashboard from "../pages/cse/csedashboard";
import ProtectedRoute from "../Routes/ProtectedRoute";
import Unauthorized from "./Unauthorized";
import ZMDSRFormContent from "../pages/zonalmanager/zmdsr";

export default function DSRApp() {
  const location = useLocation();
  const hideForDashboards = [
    "/zmdashboard",
    // "/zmdsr",
    "/tmdashboard",
    "/csedashboard",
    "/unauthorized",
    "/login",
  ];
  const showSidebar = !hideForDashboards.some((path) =>
    location.pathname.startsWith(path)
  );

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const [dsrData, setDsrData] = useState({});
  const [activities, setActivities] = useState({
    dailyPriorities: [],
    dailyMetrics: [],
    weeklyPriorities: [],
    assignedActivities: [],
    travelPlans: [],
  });
  const [partners, setPartners] = useState([]);
  const [teamPerformance, setTeamPerformance] = useState(0);

  const isAuthenticated =
    !!localStorage.getItem("email") || !!sessionStorage.getItem("token");

  const handlePartnerUpdate = (partner, action) => {
    if (action === "add") setPartners([...partners, partner]);
    else if (action === "update")
      setPartners(
        partners.map((p) => (p.uniqueId === partner.uniqueId ? partner : p))
      );
    else if (action === "delete")
      setPartners(partners.filter((p) => p.uniqueId !== partner.uniqueId));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {showSidebar && (
        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          onNavigate={(path) => {
            navigate(path);
            setSidebarOpen(false);
          }}
        />
      )}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto pt-2">
          <Routes>
            <Route
              path="/zmdashboard"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager"]}>
                  <ZMDashboard />
                </ProtectedRoute>
              }
            />

             <Route
              path="/zmdsr"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager"]}>
                  <ZMDSRFormContent />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tmdashboard"
              element={
                <ProtectedRoute allowedRoles={["Technical Manager"]}>
                  <TMDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/csedashboard"
              element={
                <ProtectedRoute allowedRoles={["Customer Service Executives"]}>
                  <CSEDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route
              path="/reports"
              element={
                <Dashboard
                  dsrData={dsrData}
                  activities={activities}
                  setActivities={setActivities}
                  teamPerformance={teamPerformance}
                  partners={partners}
                />
              }
            />
            <Route
              path="/dsr"
              element={
                isAuthenticated ? (
                  <DSRFormContent
                    dsrData={dsrData}
                    setDsrData={setDsrData}
                    setTeamPerformance={setTeamPerformance}
                  />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="/activities"
              element={
                <Activities
                  activities={activities}
                  setActivities={setActivities}
                />
              }
            />
            <Route
              path="/partners"
              element={
                isAuthenticated ? (
                  <Partners />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/Dashboard"
              element={
                isAuthenticated ? (
                  <ProtectedRoute allowedRoles={["Area Sales Manager"]}>
                    <Reports
                      dsrData={dsrData}
                      activities={activities}
                      partners={partners}
                      teamPerformance={teamPerformance}
                    />
                  </ProtectedRoute>
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="/profile"
              element={
                isAuthenticated ? <Profile /> : <Navigate to="/login" replace />
              }
            />
            <Route
              path="/"
              element={
                isAuthenticated ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="*"
              element={
                isAuthenticated ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}


