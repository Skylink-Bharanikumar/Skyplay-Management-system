import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { forgotPassword } from "../../services/authService";
import SkyplayLogo from "../../assets/Skyplay logo Landscape.png";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    setLoading(true);
    try {
      await forgotPassword(email);
      setMsg("Password reset link sent to your email.");
      setTimeout(() => navigate("/"), 2000);
    } catch {
      setError("Failed to send reset link. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ECEDFF] relative overflow-hidden">
      {/* Cloud decorations with fade-in animation */}
      <div className="absolute top-20 left-10 w-24 h-10 bg-white rounded-full opacity-70 shadow-lg animate-fade-in"></div>
      <div className="absolute top-40 right-20 w-32 h-12 bg-white rounded-full opacity-70 shadow-lg animate-fade-in delay-100"></div>
      <div className="absolute bottom-32 left-24 w-28 h-10 bg-white rounded-full opacity-70 shadow-lg animate-fade-in delay-200"></div>

      <div className="bg-white/95 backdrop-blur-sm p-8 rounded-xl shadow-2xl w-full max-w-md z-10 border border-[#D50E00]/20 transition-all duration-500 ease-in-out animate-slide-up">
        <div className="text-center mb-8">
          <img
            src={SkyplayLogo}
            alt="Skyplay Logo"
            className="mx-auto h-18 object-contain transition-transform duration-500 hover:scale-105"
          />
        </div>

        <h2 className="text-2xl font-bold text-center text-[#D50E00] mb-6 transition-colors duration-500">
          Reset Your Password
        </h2>

        <form onSubmit={handleSubmit}>
          {msg && (
            <p className="text-green-600 text-sm mb-4 p-2 bg-green-50 rounded text-center transition-all duration-500 animate-shake">
              {msg}
            </p>
          )}
          {error && (
            <p className="text-[#D50E00] text-sm mb-4 p-2 bg-[#D50E00]/10 rounded text-center transition-all duration-500 animate-shake">
              {error}
            </p>
          )}

          <div className="mb-6">
            <label className="block text-[#D50E00] text-sm font-medium mb-2 transition-colors duration-500">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-black p-3 rounded-lg focus:outline-none focus:border-[#D50E00] focus:ring-2 focus:ring-[#D50E00] transition-all duration-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <p className="text-sm text-[#D50E00] mt-2 transition-colors duration-500">
              We'll send a reset link to your email
            </p>
          </div>

          <button
            className="w-full bg-gradient-to-r from-[#D50E00] to-[#D50E00] text-white p-3 rounded-lg font-semibold hover:from-[#a30b00] hover:to-[#D50E00] transition-all duration-300 disabled:opacity-50 mb-4"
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
                Sending...
              </span>
            ) : (
              "Send Reset Link"
            )}
          </button>

          <div className="text-center">
            <Link
              to="/login"
              className="text-[#D50E00] text-sm hover:underline font-medium transition-colors duration-300"
            >
              Back to Login
            </Link>
          </div>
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
};

export default ForgotPassword;
