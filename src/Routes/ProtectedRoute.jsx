import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const role = localStorage.getItem("role"); 
  const email = localStorage.getItem("email");
  const token = sessionStorage.getItem("token") || localStorage.getItem("token");

  console.log("=== ProtectedRoute Debug ===");
  console.log("Role:", role);
  console.log("Email:", email);
  console.log("Token exists:", !!token);
  console.log("Allowed Roles:", allowedRoles);

  // Check authentication
  if (!token && !email) {
    console.log("No authentication found, redirecting to login");
    return <Navigate to="/login" replace />;
  }

  // If role is missing but user is authenticated, try to handle it
  if (!role) {
    console.log("Role missing but user authenticated");
    
    // If it's an ASM trying to access ASM routes, allow temporarily
    if (allowedRoles.includes("Area Sales Manager") && email) {
      console.log("Allowing ASM access based on email");
      return children;
    }
    
    console.log("Redirecting to unauthorized");
    return <Navigate to="/unauthorized" replace />;
  }

  // Normalize role comparison
  const userRole = role.trim();
  const normalizedAllowedRoles = allowedRoles.map(r => r.toString().trim());
  
  const hasAccess = normalizedAllowedRoles.some(allowedRole => 
    userRole.toLowerCase() === allowedRole.toLowerCase()
  );

  console.log("Access granted:", hasAccess);

  if (!hasAccess) {
    console.log("Access denied, redirecting to unauthorized");
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}