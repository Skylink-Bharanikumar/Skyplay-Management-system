import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
// import SetPassword from "./pages/auth/SetPassword";
// import Dashboard from "./pages/admin/Dashboard";
import DSRForm from "./pages/asm/DSRForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        {/* <Route path="/set-password" element={<SetPassword />} /> */}
        {/* <Route path="/dashboard" element={<Dashboard />} /> */}
        <Route path="/dsr" element={<DSRForm />} />
      </Routes>
    </Router>
  );
}

export default App;
