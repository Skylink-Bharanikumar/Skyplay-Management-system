
import users from "../mock/users.json";

// Mock login
export const login = async (email, password) => {
  const user = axios.post("http://192.168.0.214:8000/api/login/", { username: email, password });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // simulate token
  return {
    token: "dummy-jwt-token",
    user,
  };
};

// Mock forgot password
export const forgotPassword = async (email) => {
  const user = users.find((u) => u.email === email);
  if (!user) throw new Error("Email not found");

  return { message: "Password reset link sent (mock)" };
};

// Mock change password
export const changePassword = async (email, oldPassword, newPassword) => {
  const user = users.find((u) => u.email === email && u.password === oldPassword);
  if (!user) throw new Error("Old password incorrect");

  // in real API this would update DB
  user.password = newPassword;
  return { message: "Password changed successfully (mock)" };
};
