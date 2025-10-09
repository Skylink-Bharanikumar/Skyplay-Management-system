import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import SkyplayLogo from "../../../../../assets/Skyplay logo Landscape.png";
import users from "../../../../../mock/users.json";
import Skyplaylogo from "../../../../../assets/skyplay logo.jpg";
import api from "../../../../../api/axios";

export default function ZMNavbar({ children, activeTab, onOpenDSRModal }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const notificationsRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Get login email from location state or localStorage
  const loginEmail =
    location.state?.email || localStorage.getItem("email") || "";

  // Find user from users.json using loginEmail
  const user = users.find((u) => u.email === loginEmail) || {
    name: "",
    email: "",
    role: "",
    employeeId: "",
  };

  const zmProfile = {
    name: user?.name || localStorage.getItem("name") || "No Name",
    email: user?.email || localStorage.getItem("email") || "No Email",
    role: user?.role || localStorage.getItem("role") || "No Role",
    employeeId: user?.employeeId || "",
    phone: "+91 9876543210",
    joinDate: "2022-05-15",
    performance: "Top Performer (Last Quarter)",
    avatarColor: "bg-[#A0080D]",
  };

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: "New regional targets assigned",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      text: "ASM performance review pending",
      time: "Yesterday",
      read: false,
    },
    {
      id: 3,
      text: "Monthly zone meeting scheduled",
      time: "2 days ago",
      read: true,
    },
  ]);

  const handleLogout = async () => {
    localStorage.removeItem("email");
    localStorage.removeItem("name");
    localStorage.removeItem("role");
    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("token");
    await api
      .post("/auth/logout")
      .then(() => {
        navigate("/login", { replace: true });
      })
      .catch((err) => {
        console.error("Logout error:", err);
      });
  };

  const markNotificationAsRead = (id) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  // Handle Assign Target click
  const handleAssignTarget = () => {
    setQuickActionsOpen(false);

    // If we're not on the DSR page, navigate there first
    if (location.pathname !== "/zmdsr") {
      navigate("/zmdsr", {
        state: {
          name: zmProfile.name,
          email: zmProfile.email,
          openModal: true, // Flag to open modal after navigation
        },
      });
    } else {
      // If we're already on DSR page, call the callback
      if (onOpenDSRModal) {
        onOpenDSRModal();
      }
    }
  };

  const menuItems = [
    {
      path: "/zmdashboard",
      label: "Dashboard",
      active: true,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184"
          />
        </svg>
      ),
    },
    {
      path: "/zmdsr",
      label: "DSR",
      active: true,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z"
          />
        </svg>
      ),
    },
    {
      path: "/partnerassign",
      label: "Assign Partner",
      active: false,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
          />
        </svg>
      ),
    },
    {
      path: "/zmactivity",
      label: "Activity",
      active: true,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5m.75-9 3-3 2.148 2.148A12.061 12.061 0 0 1 16.5 7.605"
          />
        </svg>
      ),
    },
    {
      path: "/zmreports",
      label: "Reports",
      active: false,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"
          />
        </svg>
      ),
    },
    {
      path: "/zmprofile",
      label: "Profile",
      active: true,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
          />
        </svg>
      ),
    },
  ];

  const pageTitles = {
    zmdashboard: "Dashboard",
    zmdsr: "Daily Sales Report",
    partnerassign: "Assign Partner",
    zmactivity: "Activity Module",
    zmreports: "Reports & Analytics",
    zmprofile: "My Profile",
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMenuClick = (item) => {
    if (item.active) {
      navigate(item.path, {
        state: { name: zmProfile.name, email: zmProfile.email },
      });
    }
  };

  return (
    <div className="flex flex-col">
      {/* Top Navigation Bar */}
      <header className="shadow-sm border-b border-gray-200 fixed top-0 backdrop-blur-md bg-white/98 z-50 w-full">
        <div className="flex items-center justify-between px-6 py-3">
          {/* Left Section - Logo and Title */}
          <div className="flex items-center space-x-4 flex-shrink-0">
            <button
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 focus:outline-none transition-colors duration-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <svg
                className={`w-5 h-5 transition-transform duration-300 ${
                  mobileMenuOpen ? "rotate-90" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>

            <div className="flex items-center space-x-4">
              <img
                src={SkyplayLogo}
                alt="Skyplay"
                className="h-10 lg:h-12 w-auto object-contain"
              />

              <div className="h-6 w-px bg-gray-300 hidden md:block"></div>

              <h1 className="text-lg lg:text-xl font-semibold text-gray-900 hidden md:block">
                {pageTitles[activeTab]}
              </h1>
            </div>
          </div>

          {/* Center Section - Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 bg-gray-50 rounded-md px-1 py-1 border border-gray-200 mx-4 flex-1 justify-center max-w-2xl">
            {menuItems.map((item) => (
              <button
                key={item.path}
                className={`px-4 py-2.5 rounded-sm flex items-center space-x-2 transition-all duration-200 font-medium text-sm group relative min-w-0 ${
                  location.pathname === item.path
                    ? "bg-white text-gray-900 shadow-sm border border-gray-300"
                    : item.active
                    ? "text-gray-600 hover:bg-white hover:text-gray-800 hover:shadow-sm"
                    : "text-gray-400 cursor-not-allowed opacity-60"
                }`}
                onClick={() => handleMenuClick(item)}
                disabled={!item.active}
              >
                <span
                  className={`transition-colors duration-200 flex-shrink-0 ${
                    location.pathname === item.path
                      ? "text-gray-900"
                      : item.active
                      ? "text-gray-500 group-hover:text-gray-700"
                      : "text-gray-400"
                  }`}
                >
                  {item.icon}
                </span>
                <span className="relative whitespace-nowrap">
                  {location.pathname === item.path ? (
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-500 relative">
                      {item.label}
                      <motion.span
                        className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </span>
                  ) : (
                    item.label
                  )}
                </span>
              </button>
            ))}
          </nav>

          {/* Right Section - Navigation Icons and Profile */}
          <div className="hidden lg:flex items-center space-x-2 flex-shrink-0">
            {/* Quick Actions */}
            <div className="relative">
              <button
                className="p-2 text-gray-500 hover:text-gray-700 rounded-sm hover:bg-gray-100 transition-colors duration-200 focus:outline-none group"
                onClick={() => setQuickActionsOpen(!quickActionsOpen)}
              >
                <svg
                  className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  ></path>
                </svg>
              </button>

              {quickActionsOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg border border-gray-200 py-2 z-20 animate-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                    Quick Actions
                  </div>
                  <button
                    className="flex items-center w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                    onClick={handleAssignTarget}
                  >
                    <span className="mr-3 text-red-600">🎯</span>
                    Assign Target
                  </button>
                  <button
                    className="flex items-center w-full text-left px-3 py-2.5 text-sm text-gray-400 cursor-not-allowed"
                    disabled
                  >
                    <span className="mr-3 text-gray-400">👥</span>
                    Assign Partner (Coming Soon)
                  </button>
                  <button
                    className="flex items-center w-full text-left px-3 py-2.5 text-sm text-gray-400 cursor-not-allowed"
                    disabled
                  >
                    <span className="mr-3 text-gray-400">📅</span>
                    View Activity (Coming Soon)
                  </button>
                  <button
                    className="flex items-center w-full text-left px-3 py-2.5 text-sm text-gray-400 cursor-not-allowed"
                    disabled
                  >
                    <span className="mr-3 text-gray-400">📊</span>
                    View Reports (Coming Soon)
                  </button>
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="relative" ref={notificationsRef}>
              <button
                className="p-2 text-gray-500 hover:text-gray-700 rounded-sm hover:bg-gray-100 transition-colors duration-200 focus:outline-none relative group"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <svg
                  className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  ></path>
                </svg>
                {notifications.filter((n) => !n.read).length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium animate-bounce">
                    {notifications.filter((n) => !n.read).length}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg border border-gray-200 py-2 z-20 animate-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 border-b border-gray-100 font-semibold text-gray-800 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <span>Notifications</span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-sm">
                        {notifications.filter((n) => !n.read).length} new
                      </span>
                    </div>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-3 py-6 text-sm text-gray-500 text-center">
                        <div className="w-10 h-10 mx-auto mb-2 bg-gray-100 rounded-full flex items-center justify-center">
                          🔔
                        </div>
                        No notifications
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`px-3 py-2.5 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors duration-150 ${
                            notification.read ? "bg-white" : "bg-blue-50/50"
                          }`}
                          onClick={() =>
                            markNotificationAsRead(notification.id)
                          }
                        >
                          <div className="flex items-start space-x-2">
                            <div
                              className={`w-1.5 h-1.5 rounded-full mt-2 ${
                                notification.read
                                  ? "bg-gray-300"
                                  : "bg-blue-500"
                              }`}
                            ></div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-800">
                                {notification.text}
                              </p>
                              <p className="text-xs text-gray-500 mt-0.5">
                                {notification.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="border-t border-gray-100 bg-gray-50">
                    <button className="block w-full text-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors duration-150">
                      Mark all as read
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative" ref={profileRef}>
              <button
                className="flex items-center space-x-3 p-2 rounded-sm hover:bg-gray-100 transition-colors duration-200 focus:outline-none group"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <div className="relative">
                  <div className="w-8 h-8 rounded-sm overflow-hidden flex items-center justify-center border border-gray-300">
                    <img
                      src={Skyplaylogo}
                      alt={zmProfile.name || "ZM Logo"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full border border-white"></div>
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-gray-900 truncate max-w-[120px]">
                    {zmProfile.name || "No Name"}
                  </p>
                  <p className="text-xs text-gray-500 truncate max-w-[120px]">
                    {zmProfile.role || "No Role"}
                  </p>
                </div>
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                    showProfileMenu ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg border border-gray-200 py-2 z-20 animate-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-3 border-b border-gray-100 bg-gray-50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-sm overflow-hidden flex items-center justify-center border border-gray-300">
                        <img
                          src={Skyplaylogo}
                          alt={zmProfile.name || "ZM Logo"}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">
                          {zmProfile.name || "No Name"}
                        </p>
                        <p className="text-xs text-gray-600 font-medium">
                          {zmProfile.role || "No Role"}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {zmProfile.email || "No Email"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    className="flex items-center w-full text-left px-3 py-2.5 text-sm text-gray-400 cursor-not-allowed"
                    disabled
                  >
                    <span className="mr-3 text-gray-400">👤</span>
                    View Profile (Coming Soon)
                  </button>
                  <div className="border-t border-gray-100 my-1"></div>
                  <button
                    className="flex items-center w-full text-left px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150"
                    onClick={handleLogout}
                  >
                    <span className="mr-3">🚪</span>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Profile Icon */}
          <div className="lg:hidden">
            <button
              className="flex items-center space-x-2 p-1 rounded-sm hover:bg-gray-100 transition-colors duration-200 focus:outline-none group"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <div className="relative">
                <div className="w-8 h-8 rounded-sm overflow-hidden flex items-center justify-center border border-gray-300">
                  <img
                    src={Skyplaylogo}
                    alt={zmProfile.name || "ZM Logo"}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full border border-white"></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Sidebar Navigation */}
        <div
          ref={mobileMenuRef}
          className={`lg:hidden fixed inset-y-0 left-0 w-64 bg-white/95 backdrop-blur-md shadow-xl border-r border-gray-200/50 transform transition-transform duration-300 ease-in-out ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{ zIndex: 100 }}
        >
          <div className="flex flex-col bg-gray-100">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200/50 bg-white/50">
              <img
                src={SkyplayLogo}
                alt="Skyplay"
                className="h-10 w-auto object-contain"
              />
              <button
                className="p-1 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100/50 transition-colors duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Sidebar Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {menuItems.map((item) => (
                <button
                  key={item.path}
                  className={`w-full text-left px-3 py-3 rounded-lg flex items-center space-x-3 transition-all duration-200 font-medium text-sm ${
                    location.pathname === item.path
                      ? "bg-gradient-to-r from-red-50/80 to-red-50/80 text-gray-900 border-l-4 border-red-500 shadow-sm"
                      : item.active
                      ? "text-gray-600 hover:bg-gray-50/50 hover:text-gray-800"
                      : "text-gray-400 cursor-not-allowed opacity-60"
                  }`}
                  onClick={() => {
                    if (item.active) {
                      handleMenuClick(item);
                      setMobileMenuOpen(false);
                    }
                  }}
                  disabled={!item.active}
                >
                  <span
                    className={`${
                      location.pathname === item.path
                        ? "text-red-600"
                        : item.active
                        ? "text-gray-500"
                        : "text-gray-400"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="font-medium">
                    {location.pathname === item.path ? (
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-500">
                        {item.label}
                      </span>
                    ) : (
                      item.label
                    )}
                  </span>
                </button>
              ))}
            </nav>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-gray-200/50 bg-white/50">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 rounded-sm overflow-hidden border border-gray-300">
                  <img
                    src={Skyplaylogo}
                    alt={zmProfile.name || "ZM Logo"}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {zmProfile.name || "No Name"}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {zmProfile.role || "No Role"}
                  </p>
                </div>
              </div>
              <button
                className="w-full px-3 py-2.5 text-sm text-red-600 hover:bg-red-50/50 rounded-lg transition-all duration-200 flex items-center space-x-2 font-medium border border-red-100 hover:border-red-200"
                onClick={handleLogout}
              >
                <span>🚪</span>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 overflow-auto relative">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.01] pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #000 1px, transparent 0)`,
              backgroundSize: "20px 20px",
            }}
          ></div>
        </div>

        <div className="relative p-4 md:p-6 lg:p-8">
          {/* Mobile Page Title */}
          <div className="mb-6 lg:hidden">
            <h1 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
              <span>{pageTitles[activeTab]}</span>
              <div className="w-1.5 h-1.5 bg-gray-900 rounded-full animate-pulse"></div>
            </h1>
            <div className="mt-1 h-0.5 w-12 bg-gradient-to-r from-red-500 to-red-500 rounded-full"></div>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
