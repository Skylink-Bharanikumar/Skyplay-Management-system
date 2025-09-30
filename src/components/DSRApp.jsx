import { useState, useEffect } from "react";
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
import DebugComponent from "./DebugComponent"; // Temporary

export default function DSRApp() {
  const location = useLocation();
  const hideForDashboards = [
    "/zmdashboard",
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

  // Debug: Check what's stored
  useEffect(() => {
    console.log("=== DEBUG INFO ===");
    console.log("Role in localStorage:", localStorage.getItem("role"));
    console.log("Email in localStorage:", localStorage.getItem("email"));
    console.log("Token in sessionStorage:", sessionStorage.getItem("token"));
    console.log("Current path:", location.pathname);
    console.log("===================");
  }, [location]);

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
      {/* Temporary debug */}
      <DebugComponent />
      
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
            {/* Zonal Manager Routes */}
            <Route
              path="/zmdashboard"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager", "zonal manager", "ZM"]}>
                  <ZMDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/zmdsr"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager", "zonal manager", "ZM"]}>
                  <ZMDSRFormContent />
                </ProtectedRoute>
              }
            />

            {/* Technical Manager Routes */}
            <Route
              path="/tmdashboard"
              element={
                <ProtectedRoute allowedRoles={["Technical Manager", "technical manager", "TM"]}>
                  <TMDashboard />
                </ProtectedRoute>
              }
            />

            {/* CSE Routes */}
            <Route
              path="/csedashboard"
              element={
                <ProtectedRoute allowedRoles={["Customer Service Executives", "customer service executives", "CSE"]}>
                  <CSEDashboard />
                </ProtectedRoute>
              }
            />

            {/* ASM Routes - FIXED: Using consistent role names */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={[
                  "Area Sales Manager", 
                  "area sales manager", 
                  "ASM",
                  "Area Sales Executive",
                  "area sales executive"
                ]}>
                  <Reports
                    dsrData={dsrData}
                    activities={activities}
                    partners={partners}
                    teamPerformance={teamPerformance}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/reports"
              element={
                <ProtectedRoute allowedRoles={[
                  "Area Sales Manager", 
                  "area sales manager", 
                  "ASM",
                  "Area Sales Executive",
                  "area sales executive"
                ]}>
                  <Dashboard
                    dsrData={dsrData}
                    activities={activities}
                    setActivities={setActivities}
                    teamPerformance={teamPerformance}
                    partners={partners}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dsr"
              element={
                <ProtectedRoute allowedRoles={[
                  "Area Sales Manager", 
                  "area sales manager", 
                  "ASM",
                  "Area Sales Executive",
                  "area sales executive"
                ]}>
                  <DSRFormContent
                    dsrData={dsrData}
                    setDsrData={setDsrData}
                    setTeamPerformance={setTeamPerformance}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/activities"
              element={
                <ProtectedRoute allowedRoles={[
                  "Area Sales Manager", 
                  "area sales manager", 
                  "ASM",
                  "Area Sales Executive",
                  "area sales executive"
                ]}>
                  <Activities
                    activities={activities}
                    setActivities={setActivities}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/partners"
              element={
                <ProtectedRoute allowedRoles={[
                  "Area Sales Manager", 
                  "area sales manager", 
                  "ASM",
                  "Area Sales Executive",
                  "area sales executive"
                ]}>
                  <Partners />
                </ProtectedRoute>
              }
            />

            {/* Common Routes */}
            <Route
              path="/profile"
              element={
                isAuthenticated ? <Profile /> : <Navigate to="/login" replace />
              }
            />
            <Route path="/unauthorized" element={<Unauthorized />} />
            
            {/* Default Routes */}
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