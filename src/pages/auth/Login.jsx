import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../services/authService";
import SkyplayLogo from "../../assets/Skyplay logo Landscape.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await login(email, password);

      if (res.status === "SET_PASSWORD_REQUIRED") {
        navigate("/set-password", { state: { email } });
      } else if (res.token) {
        localStorage.setItem("token", res.token);
        navigate("/dsr");
      } else {
        setError("Unexpected response, please try again.");
      }
    } catch {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ECEDFF] relative overflow-hidden px-2">
      {/* Cloud decorations with fade-in animation */}
      <div className="absolute top-10 left-2 w-16 h-6 bg-white rounded-full opacity-70 shadow-lg md:top-20 md:left-10 md:w-24 md:h-10 animate-fade-in"></div>
      <div className="absolute top-28 right-4 w-20 h-7 bg-white rounded-full opacity-70 shadow-lg md:top-40 md:right-20 md:w-32 md:h-12 animate-fade-in delay-100"></div>
      <div className="absolute bottom-24 left-8 w-20 h-6 bg-white rounded-full opacity-70 shadow-lg md:bottom-32 md:left-24 md:w-28 md:h-10 animate-fade-in delay-200"></div>

      <div className="bg-[#f3f3f3] backdrop-blur-sm p-4 rounded-xl shadow-2xl w-full max-w-md z-10 border-none sm:p-6 md:p-8 transition-all duration-500 ease-in-out animate-slide-up">
        <div className="text-center mb-6 md:mb-8">
          <img
            src={SkyplayLogo}
            alt="Skyplay Logo"
            className="mx-auto h-12 object-contain md:h-18 transition-transform duration-500 hover:scale-105"
          />
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-center text-[#D50E00] mb-4 md:mb-6 transition-colors duration-500">
          Welcome to Skyplay!
        </h2>

        <form onSubmit={handleLogin}>
          {error && (
            <p className="text-[#D50E00] text-sm mb-3 md:mb-4 p-2 bg-[#D50E00]/10 rounded text-center transition-all duration-500 animate-shake">
              {error}
            </p>
          )}

          <div className="mb-3 md:mb-4">
            <label className="block text-sm font-medium mb-1 md:mb-2 text-[#D50E00] transition-colors duration-500">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-black p-2 md:p-3 rounded-lg focus:border-[#D50E00] focus:ring-2 focus:ring-[#D50E00] focus:outline-none text-sm transition-all duration-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3 md:mb-4">
            <label className="block text-sm font-medium mb-1 md:mb-2 text-[#D50E00] transition-colors duration-500">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-black p-2 md:p-3 rounded-lg focus:border-[#D50E00] focus:ring-2 focus:ring-[#D50E00] focus:outline-none text-sm transition-all duration-300"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="mb-4 text-right">
            <Link
              to="/forgot-password"
              className="text-[#D50E00] text-xs md:text-sm hover:underline font-medium transition-colors duration-300"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#D50E00] to-[#D50E00] text-white p-2 md:p-3 rounded-lg font-semibold hover:from-[#a30b00] hover:to-[#D50E00] transition-all duration-300 disabled:opacity-50 text-sm md:text-base"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center">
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
                Logging in...
              </span>
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
      {/* Tailwind custom keyframes for animation */}
      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 0.7; }
          }
          .animate-fade-in {
            animation: fade-in 1s ease-in;
          }
          .delay-100 { animation-delay: 0.1s; }
          .delay-200 { animation-delay: 0.2s; }
          @keyframes slide-up {
            from { transform: translateY(40px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-slide-up {
            animation: slide-up 0.7s cubic-bezier(0.4,0,0.2,1);
          }
          @keyframes shake {
            10%, 90% { transform: translateX(-1px); }
            20%, 80% { transform: translateX(2px); }
            30%, 50%, 70% { transform: translateX(-4px); }
            40%, 60% { transform: translateX(4px); }
          }
          .animate-shake {
            animation: shake 0.4s;
          }
        `}
      </style>
    </div>
  );
}
