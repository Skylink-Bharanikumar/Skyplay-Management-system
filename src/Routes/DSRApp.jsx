import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Sidebar from "../components/ASM/Pages/Sidebar";
import Dashboard from "../components/ASM/Pages/ASM Reports/Report";
import Partners from "../components/ASM/Pages/Partners";
import Reports from "../components/ASM/Pages/Dashboard";
import Profile from "../components/ASM/Profile";
import ZMDashboard from "../components/ZM/components/Pages/ZMDashboard/zmdashboard";
import CSEDashboard from "../components/CSE/csedashboard";
import ProtectedRoute from "./ProtectedRoute";
import Unauthorized from "./Unauthorized";

import ZMNavbar from "../components/ZM/components/Pages/ZMNavbar/ZMNavbar";

import ZMDSRFormContent from "../components/ZM/ZMDSRFormContent";

import ZonalActivity from "../components/ZM/components/Pages/ZMActivity/Zonalactivity";
import ZmProfile from "../components/ZM/components/Pages/ZMProfile/ZmProfile";
import DSRFormContent from "../components/ASM/Pages/DSR/DSRFormContent";
import api from "../api/axios";
import Activities from "../components/ASM/Pages/ASM Activity/Activities";
import ZMPatnerAssign from "../components/ZM/components/Pages/ZMPartner/ZMPartnerAssign";
import ZMReports from "../components/ZM/components/Pages/ZMReports/ZonalReport";

// Import TM components
import TMNavbar from "../components/TM/TMNavbar/TMNavbar";
import TMProfile from "../components/TM/TMProfile/TMProfile";
import TMReports from "../components/TM/TMReports/TMReports";
import TechnicalManagerDashboard from "../components/TM/TMDashboard/TMDashboard";
import TMActivityManagement from "../components/TM/TMAssignTarget/TMTarget";

// Import CSE components
import CSENavbar from "../components/CSE/CSENavbar/CSENavbar";
// import CSEDailyTask from "../components/CSE/CSEDailyTask/CSEDailyTask";
import CSEActivities from "../components/CSE/CSEActivities/CSEActivities";
import CSEProfile from "../components/CSE/CSEProfile/CSEProfile";
import CSEReports from "../components/CSE/CSEReports/CSEReports";
import FseDashboard from "../components/FSE/FSEDashboard";
import FSENavbar from "../components/FSE/FSENavbar/FSENavbar";
import FSEActivity from "../components/FSE/FSEActivity/FSEActivity";
import FSEProfile from "../components/FSE/FSEProfile/FSEProfile";
// import CSEReports from "../components/CSE/CSEReports/CSEReports";
// import CSEProfile from "../components/CSE/CSEProfile/CSEProfile";

// Helper function to get route based on role
const getRouteForRole = (role) => {
  if (!role) return "/login";

  const normalizedRole = role.trim().toLowerCase();

  if (normalizedRole.includes("zonal") || normalizedRole === "zm") {
    return "/zmdashboard";
  } else if (normalizedRole.includes("technical") || normalizedRole === "tm") {
    return "/tmdashboard";
  } else if (normalizedRole.includes("customer") || normalizedRole === "cse") {
    return "/csedashboard";
  } else if (normalizedRole.includes("sales") || normalizedRole === "asm") {
    return "/dashboard";
  }

  return "/dashboard";
};

export default function DSRApp() {
  const location = useLocation();
  const navigate = useNavigate();

  const hideForDashboards = [
    "/zmdashboard",
    "/zmdsr",
    "/partnerassign",
    "/zmactivity",
    "/zmreports",
    "/zmprofile",
    "/tmdashboard",
    "/tmassigntarget",
    "/tmactivity",
    "/tmreport",
    "/tmprofile",
    "/csedashboard",
    "/csedailytask",
    "/cseactivities",
    "/csereport",
    "/cseprofile",
    "/unauthorized",
    "/login",
  ];

  // Determine if we're on a ZM route
  const isZMRoute = location.pathname.startsWith("/zm");

  // Determine if we're on a TM route
  const isTMRoute = location.pathname.startsWith("/tm");

  // Determine if we're on a CSE route
  const isCSERoute = location.pathname.startsWith("/cse");

  // Determine if we're on an ASM route
  const isASMRoute = [
    "/dashboard",
    "/dsr",
    "/partners",
    "/activities",
    "/reports",
    "/profile",
  ].some((path) => location.pathname.startsWith(path));

  // Show ASM sidebar for ASM routes only
  const showSidebar =
    !hideForDashboards.includes(location.pathname) && isASMRoute;

  // Get active tab for navbar
  const getActiveTab = () => {
    const path = location.pathname;
    // ZM routes
    if (path.startsWith("/zmdashboard")) return "zmdashboard";
    if (path.startsWith("/zmdsr")) return "zmdsr";
    if (path.startsWith("/partnerassign")) return "partnerassign";
    if (path.startsWith("/zmactivity")) return "zmactivity";
    if (path.startsWith("/zmreports")) return "zmreports";
    if (path.startsWith("/zmprofile")) return "zmprofile";

    // TM routes
    if (path.startsWith("/tmdashboard")) return "tmdashboard";
    if (path.startsWith("/tmassigntarget")) return "tmassigntarget";
    if (path.startsWith("/tmactivity")) return "tmactivity";
    if (path.startsWith("/tmreport")) return "tmreport";
    if (path.startsWith("/tmprofile")) return "tmprofile";

    // CSE routes
    if (path.startsWith("/csedashboard")) return "csedashboard";
    if (path.startsWith("/csedailytask")) return "csedailytask";
    if (path.startsWith("/cseactivities")) return "cseactivities";
    if (path.startsWith("/csereport")) return "csereport";
    if (path.startsWith("/cseprofile")) return "cseprofile";

    // ASM routes
    if (path.startsWith("/dashboard")) return "dashboard";
    if (path.startsWith("/dsr")) return "dsr";
    if (path.startsWith("/partners")) return "partners";
    if (path.startsWith("/activities")) return "activities";
    if (path.startsWith("/reports")) return "reports";
    if (path.startsWith("/profile")) return "profile";
    return "dashboard";
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);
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

  // Authentication data
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const isAuthenticated = !!(token && email && isLoggedIn);

  // Only redirect from "/" if authenticated
  useEffect(() => {
    if (location.pathname === "/") {
      if (!isAuthenticated) {
        logout();
      } else {
        const targetRoute = getRouteForRole(role);
        navigate(targetRoute, { replace: true });
      }
    }
  }, [isAuthenticated, role, navigate, location.pathname]);

  const logout = async () => {
    await api
      .post("/logout")
      .then(() => {
        navigate("/login", { replace: true });
      })
      .catch((err) => {
        console.error("Logout error:", err);
      });
  };

  // Redirect component for unknown routes
  const RoleBasedRedirect = () => {
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    const targetRoute = getRouteForRole(role);
    return <Navigate to={targetRoute} replace />;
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
            {/* Zonal Manager Routes */}
            <Route
              path="/zmdashboard"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager", "ZM"]}>
                  <ZMNavbar activeTab={getActiveTab()}>
                    <ZMDashboard />
                  </ZMNavbar>
                </ProtectedRoute>
              }
            />
            <Route
              path="/zmactivity"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager", "ZM"]}>
                  <ZMNavbar activeTab={getActiveTab()}>
                    <ZonalActivity />
                  </ZMNavbar>
                </ProtectedRoute>
              }
            />
            <Route
              path="/zmdsr"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager", "ZM"]}>
                  <ZMNavbar activeTab={getActiveTab()}>
                    <ZMDSRFormContent />
                  </ZMNavbar>
                </ProtectedRoute>
              }
            />
            <Route
              path="/partnerassign"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager", "ZM"]}>
                  <ZMNavbar activeTab={getActiveTab()}>
                    <ZMPatnerAssign />
                  </ZMNavbar>
                </ProtectedRoute>
              }
            />
            <Route
              path="/zmreports"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager", "ZM"]}>
                  <ZMNavbar activeTab={getActiveTab()}>
                    <ZMReports />
                  </ZMNavbar>
                </ProtectedRoute>
              }
            />
            <Route
              path="/zmprofile"
              element={
                <ProtectedRoute allowedRoles={["Zonal Manager", "ZM"]}>
                  <ZMNavbar activeTab={getActiveTab()}>
                    <ZmProfile />
                  </ZMNavbar>
                </ProtectedRoute>
              }
            />

            {/* Technical Manager Routes */}
            <Route
              path="/tmdashboard"
              element={
                <ProtectedRoute allowedRoles={["Technical Manager", "TM"]}>
                  <TMNavbar activeTab={getActiveTab()}>
                    <TechnicalManagerDashboard />
                  </TMNavbar>
                </ProtectedRoute>
              }
            />
            <Route
              path="/tmassigntarget"
              element={
                <ProtectedRoute allowedRoles={["Technical Manager", "TM"]}>
                  <TMNavbar activeTab={getActiveTab()}>
                    <TMActivityManagement />
                  </TMNavbar>
                </ProtectedRoute>
              }
            />
            <Route
              path="/tmprofile"
              element={
                <ProtectedRoute allowedRoles={["Technical Manager", "TM"]}>
                  <TMNavbar activeTab={getActiveTab()}>
                    <TMProfile />
                  </TMNavbar>
                </ProtectedRoute>
              }
            />
            <Route
              path="/tmreport"
              element={
                <ProtectedRoute allowedRoles={["Technical Manager", "TM"]}>
                  <TMNavbar activeTab={getActiveTab()}>
                    <TMReports />
                  </TMNavbar>
                </ProtectedRoute>
              }
            />

            {/* CSE Routes */}
            <Route
              path="/csedashboard"
              element={
                <ProtectedRoute
                  allowedRoles={["Customer Service Executives", "CSE"]}
                >
                  <CSENavbar activeTab={getActiveTab()}>
                    <CSEDashboard />
                  </CSENavbar>
                </ProtectedRoute>
              }
            />

            <Route
              path="/cseactivities"
              element={
                <ProtectedRoute
                  allowedRoles={["Customer Service Executives", "CSE"]}
                >
                  <CSENavbar activeTab={getActiveTab()}>
                    <CSEActivities />
                  </CSENavbar>
                </ProtectedRoute>
              }
            />

            <Route
              path="/cseprofile"
              element={
                <ProtectedRoute
                  allowedRoles={["Customer Service Executives", "CSE"]}
                >
                  <CSENavbar activeTab={getActiveTab()}>
                    <CSEProfile />
                  </CSENavbar>
                </ProtectedRoute>
              }
            />

            <Route
              path="/csereport"
              element={
                <ProtectedRoute
                  allowedRoles={["Customer Service Executives", "CSE"]}
                >
                  <CSENavbar activeTab={getActiveTab()}>
                    <CSEReports />
                  </CSENavbar>
                </ProtectedRoute>
              }
            />

            <Route
              path="/fsedashboard"
              element={
                <ProtectedRoute allowedRoles={["Field Sales Executive", "FSE"]}>
                  <FSENavbar activeTab={getActiveTab()}>
                    <FseDashboard />
                  </FSENavbar>
                </ProtectedRoute>
              }
            />

            <Route
              path="/fseactivity"
              element={
                <ProtectedRoute allowedRoles={["Field Sales Executive", "FSE"]}>
                  <FSENavbar activeTab={getActiveTab()}>
                    <FSEActivity />
                  </FSENavbar>
                </ProtectedRoute>
              }
            />

            <Route
              path="/fseprofile"
              element={
                <ProtectedRoute allowedRoles={["Field Sales Executive", "FSE"]}>
                  <FSENavbar activeTab={getActiveTab()}>
                    <FSEProfile />
                  </FSENavbar>
                </ProtectedRoute>
              }
            />
            {/* <Route
              path="/csedailytask"
              element={
                <ProtectedRoute allowedRoles={["Customer Service Executives", "CSE"]}>
                  <CSENavbar activeTab={getActiveTab()}>
                    <CSEDailyTask />
                  </CSENavbar>
                </ProtectedRoute>
              }
            />
        
           
            */}

            {/* ASM Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={["Area Sales Manager", "ASM"]}>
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
                <ProtectedRoute allowedRoles={["Area Sales Manager", "ASM"]}>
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
                <ProtectedRoute allowedRoles={["Area Sales Manager", "ASM"]}>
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
                <ProtectedRoute allowedRoles={["Area Sales Manager", "ASM"]}>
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
                <ProtectedRoute allowedRoles={["Area Sales Manager", "ASM"]}>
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

            {/* Default / Catch-all */}
            <Route path="/" element={<RoleBasedRedirect />} />
            <Route path="*" element={<RoleBasedRedirect />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
