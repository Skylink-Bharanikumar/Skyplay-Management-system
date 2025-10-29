import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import SkyplayLogo from "../../assets/Skyplay logo Landscape.png";
import users from "../../mock/users.json";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../api/axios";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState({ email: false, password: false });

  const axiosapi = api;
  const navigate = useNavigate();
  const { setAccessToken } = useAuth();

  const allowedRoles = [
    "Zonal Manager",
    "Area Sales Manager",
    "Technical Manager",
    "Customer Service Executives",
    "Field Sales Executive",
  ];

  const getRouteForRole = (role) => {
    switch (role) {
      case "Zonal Manager":
        return "/zmdashboard";
      case "Area Sales Manager":
        return "/dashboard";
      case "Technical Manager":
        return "/tmdashboard";
      case "Customer Service Executives":
        return "/csedashboard";
      case "Field Sales Executive": // Add FSE case
        return "/fsedashboard";
      default:
        return "/dashboard";
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Clear any existing data
    localStorage.removeItem("email");
    localStorage.removeItem("name");
    localStorage.removeItem("role");
    sessionStorage.removeItem("token");
    localStorage.removeItem("token"); // Also clear from localStorage

    // 1️⃣ Local login demo
    const localUser = users.find(
      (u) => u.email === email && u.password === password
    );
    if (localUser) {
      // Store in localStorage for persistent session
      localStorage.setItem("email", localUser.email);
      localStorage.setItem("name", localUser.name);
      localStorage.setItem("role", localUser.role);
      localStorage.setItem("token", "local-test-token");
      localStorage.setItem("isLoggedIn", "true"); // Flag for session persistence

      sessionStorage.setItem("token", "local-test-token");
      setAccessToken("local-test-token");

      navigate(getRouteForRole(localUser.role), {
        state: {
          email: localUser.email,
          name: localUser.name,
          role: localUser.role,
        },
      });

      setLoading(false);
      return;
    }

    // 2️⃣ Backend login
    try {
      const response = await api.post("/login", {
        username: email,
        password: password,
      });

      const res = response.data;
      console.log("API Response:", res);

      if (res.message === "Login successful" && res.token) {
        let userRole = res.user?.role?.trim() || "";
        const userName = res.user?.name || "";
        const userEmail = res.user?.email || email;

        if (!allowedRoles.includes(userRole)) {
          userRole = "Area Sales Manager";
        }

        // Store in localStorage for persistent session
        localStorage.setItem("token", res.token);
        localStorage.setItem("email", userEmail);
        localStorage.setItem("name", userName);
        localStorage.setItem("role", userRole);
        localStorage.setItem("isLoggedIn", "true"); // Flag for session persistence

        sessionStorage.setItem("token", res.token);
        setAccessToken(res.token);

        console.log("Stored user data:", {
          email: userEmail,
          name: userName,
          role: userRole,
        });

        navigate(getRouteForRole(userRole), {
          state: {
            name: userName,
            role: userRole,
          },
        });
      } else {
        setError("Unexpected response, please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ECEDFF] relative overflow-hidden px-4">
      {/* Enhanced Rounded Boxes Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large rounded boxes */}
        <div className="absolute top-10 left-4 w-20 h-20 bg-white rounded-2xl opacity-70 shadow-lg md:top-20 md:left-10 md:w-32 md:h-32 animate-float-slow rotate-6"></div>
        <div className="absolute top-40 right-8 w-16 h-16 bg-white rounded-2xl opacity-70 shadow-lg md:top-60 md:right-20 md:w-28 md:h-28 animate-float-medium -rotate-3"></div>
        <div className="absolute bottom-32 left-10 w-24 h-24 bg-white rounded-2xl opacity-70 shadow-lg md:bottom-40 md:left-24 md:w-40 md:h-40 animate-float-slow rotate-12"></div>
        <div className="absolute bottom-20 right-12 w-12 h-12 bg-white rounded-2xl opacity-70 shadow-lg md:bottom-32 md:right-32 md:w-24 md:h-24 animate-float-fast -rotate-6"></div>

        {/* Additional smaller boxes */}
        <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-white rounded-xl opacity-60 shadow-md animate-float-fast rotate-45"></div>
        <div className="absolute top-1/3 right-1/4 w-10 h-10 bg-white rounded-xl opacity-60 shadow-md animate-float-medium -rotate-45"></div>
        <div className="absolute bottom-1/4 left-1/3 w-6 h-6 bg-white rounded-lg opacity-60 shadow-md animate-float-slow rotate-90"></div>
        <div className="absolute bottom-1/3 right-1/3 w-14 h-14 bg-white rounded-2xl opacity-60 shadow-lg animate-float-medium rotate-30"></div>

        {/* Gradient overlay for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#ECEDFF] via-transparent to-[#ECEDFF]"></div>
      </div>

      {/* Main Login Card */}
      <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl w-full max-w-md z-10 border border-gray-100 sm:p-8 md:p-10 transition-all duration-500 ease-in-out animate-slide-up hover:shadow-3xl">
        {/* Enhanced Header Section */}
        <div className="text-center mb-8 md:mb-10">
          <div className="relative inline-block mb-4">
            <img
              src={SkyplayLogo}
              alt="Skyplay Logo"
              className="mx-auto h-14 object-contain md:h-20 transition-all duration-500 hover:scale-105"
            />
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-red-500 to-red-600 rounded-full"></div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-2">
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">
              Skyplay
            </span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base font-medium">
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 animate-shake">
              <div className="flex items-center">
                <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-red-800 text-sm font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Enhanced Email Field */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your email"
                className={`w-full border-2 bg-white/80 backdrop-blur-sm p-4 rounded-xl focus:outline-none transition-all duration-300 text-sm font-medium ${
                  isFocused.email
                    ? "border-red-500 ring-2 ring-red-500/20 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() =>
                  setIsFocused((prev) => ({ ...prev, email: true }))
                }
                onBlur={() =>
                  setIsFocused((prev) => ({ ...prev, email: false }))
                }
                required
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <svg
                  className={`w-5 h-5 transition-colors duration-300 ${
                    isFocused.email ? "text-red-500" : "text-gray-400"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Enhanced Password Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-gray-700">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-red-600 text-xs font-semibold hover:text-red-700 transition-colors duration-200 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input
                type="password"
                placeholder="Enter your password"
                className={`w-full border-2 bg-white/80 backdrop-blur-sm p-4 rounded-xl focus:outline-none transition-all duration-300 text-sm font-medium ${
                  isFocused.password
                    ? "border-red-500 ring-2 ring-red-500/20 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() =>
                  setIsFocused((prev) => ({ ...prev, password: true }))
                }
                onBlur={() =>
                  setIsFocused((prev) => ({ ...prev, password: false }))
                }
                required
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <svg
                  className={`w-5 h-5 transition-colors duration-300 ${
                    isFocused.password ? "text-red-500" : "text-gray-400"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Enhanced Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] group relative overflow-hidden"
            disabled={loading}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            {loading ? (
              <span className="flex items-center justify-center relative z-10">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Signing in...
              </span>
            ) : (
              <span className="flex items-center justify-center relative z-10">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                  />
                </svg>
                Sign In
              </span>
            )}
          </button>
        </form>

        {/* Enhanced Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-center text-gray-600 text-xs font-medium">
            Secure access to your professional workspace
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px) rotate(6deg); }
            50% { transform: translateY(-15px) rotate(6deg); }
          }
          
          @keyframes float-medium {
            0%, 100% { transform: translateY(0px) rotate(-3deg); }
            50% { transform: translateY(-12px) rotate(-3deg); }
          }
          
          @keyframes float-fast {
            0%, 100% { transform: translateY(0px) rotate(-6deg); }
            50% { transform: translateY(-8px) rotate(-6deg); }
          }
          
          .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
          .animate-float-medium { animation: float-medium 5s ease-in-out infinite; }
          .animate-float-fast { animation: float-fast 4s ease-in-out infinite; }

          @keyframes slide-up {
            from { transform: translateY(40px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-slide-up { animation: slide-up 0.7s cubic-bezier(0.4,0,0.2,1); }

          @keyframes shake {
            10%, 90% { transform: translateX(-1px); }
            20%, 80% { transform: translateX(2px); }
            30%, 50%, 70% { transform: translateX(-4px); }
            40%, 60% { transform: translateX(4px); }
          }
          .animate-shake { animation: shake 0.4s; }

          .shadow-3xl {
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
          }
        `}
      </style>
    </div>
  );
}
