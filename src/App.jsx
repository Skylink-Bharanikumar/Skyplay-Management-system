import { Routes, Route } from "react-router-dom";


import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import DSRApp from "./Routes/DSRApp";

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
