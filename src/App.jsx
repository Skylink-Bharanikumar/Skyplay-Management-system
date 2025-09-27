import { Routes, Route } from "react-router-dom";

import DSRApp from "./components/DSRApp";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/*" element={<DSRApp />} />
      </Routes>
    </div>
  );
}

export default App;
