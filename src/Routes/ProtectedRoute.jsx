import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const role = localStorage.getItem("role");
  const email = localStorage.getItem("email");
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  console.log("=== ProtectedRoute Debug ===");
  console.log("Role:", role);
  console.log("Email:", email);
  console.log("Token exists:", !!token);
  console.log("Is Logged In:", isLoggedIn);
  console.log("Allowed Roles:", allowedRoles);

  // Step 1: Check if user is authenticated
  if (!token || !email || !isLoggedIn) {
    console.log("Not authenticated - redirecting to login");
    return <Navigate to="/login" replace />;
  }

  // Step 2: Check if role exists
  if (!role || role.trim() === "") {
    console.log("Role missing - redirecting to unauthorized");
    return <Navigate to="/unauthorized" replace />;
  }

  // Step 3: Comprehensive role matching
  const userRole = role.trim().toLowerCase();

  // Normalize all allowed roles to lowercase
  const normalizedAllowedRoles = allowedRoles.map((r) =>
    r.toString().trim().toLowerCase()
  );

  console.log("User Role (normalized):", userRole);
  console.log("Allowed Roles (normalized):", normalizedAllowedRoles);

  // Define all possible role variations (all in lowercase for matching)
  const roleVariations = {
    zonal_manager: [
      "zonal manager",
      "zonalmanager",
      "zonal-manager",
      "zonal_manager",
      "zm",
      "zonal",
      "manager zonal",
      "ZONAL MANAGER",
      "ZONALMANAGER",
      "ZONAL-MANAGER",
      "ZONAL_MANAGER",
      "ZM",
      "Zonal Manager",
      "ZonalManager",
      "Zonal-Manager",
      "Zonal_Manager",
    ].map((r) => r.toLowerCase()),
    area_sales_manager: [
      "area sales manager",
      "areasalesmanager",
      "area-sales-manager",
      "area_sales_manager",
      "asm",
      "area sales executive",
      "areasalesexecutive",
      "area-sales-executive",
      "area_sales_executive",
      "sales manager",
      "salesmanager",
      "area manager",
      "areamanager",
      "AREA SALES MANAGER",
      "AREASALESMANAGER",
      "AREA-SALES-MANAGER",
      "AREA_SALES_MANAGER",
      "ASM",
      "AREA SALES EXECUTIVE",
      "AREASALESEXECUTIVE",
      "Area Sales Manager",
      "AreaSalesManager",
      "Area Sales Executive",
      "AreaSalesExecutive",
    ].map((r) => r.toLowerCase()),
    technical_manager: [
      "technical manager",
      "technicalmanager",
      "technical-manager",
      "technical_manager",
      "tm",
      "technical",
      "manager technical",
      "tech manager",
      "techmanager",
      "TECHNICAL MANAGER",
      "TECHNICALMANAGER",
      "TECHNICAL-MANAGER",
      "TECHNICAL_MANAGER",
      "TM",
      "Technical Manager",
      "TechnicalManager",
      "Tech Manager",
      "TechManager",
    ].map((r) => r.toLowerCase()),
    customer_service: [
      "customer service executives",
      "customer service executive",
      "customerserviceexecutives",
      "customerserviceexecutive",
      "customer-service-executives",
      "customer-service-executive",
      "customer_service_executives",
      "customer_service_executive",
      "cse",
      "customer service",
      "customerservice",
      "service executive",
      "serviceexecutive",
      "CUSTOMER SERVICE EXECUTIVES",
      "CUSTOMER SERVICE EXECUTIVE",
      "CUSTOMERSERVICEEXECUTIVES",
      "CSE",
      "Customer Service Executives",
      "Customer Service Executive",
      "CustomerServiceExecutives",
      "CustomerServiceExecutive",
    ].map((r) => r.toLowerCase()),

    field_sales_executive: [
      "field sales executive",
      "fieldsalesexecutive",
      "field-sales-executive",
      "field_sales_executive",
      "fse",
      "field executive",
      "fieldexecutive",
      "field sales",
      "fieldsales",
      "FIELD SALES EXECUTIVE",
      "FIELDSALESEXECUTIVE",
      "FIELD-SALES-EXECUTIVE",
      "FIELD_SALES_EXECUTIVE",
      "FSE",
      "Field Sales Executive",
      "FieldSalesExecutive",
      "Field Executive",
      "FieldExecutive",
    ].map((r) => r.toLowerCase()),
  };

  // Function to check if user role matches any variation in a role group
  const matchesRoleGroup = (roleGroup) => {
    return roleGroup.some((variation) => {
      // Exact match
      if (userRole === variation) return true;

      // Contains match (for partial matches)
      if (userRole.includes(variation) || variation.includes(userRole)) {
        // But ensure it's not a false positive (e.g., "manager" shouldn't match "zonal manager" alone)
        const words = variation.split(/[\s-_]+/);
        const userWords = userRole.split(/[\s-_]+/);

        // Check if all words in either direction match
        const allWordsMatch = words.every((word) =>
          userWords.some(
            (uWord) => uWord.includes(word) || word.includes(uWord)
          )
        );

        return allWordsMatch;
      }

      return false;
    });
  };

  // Check if any allowed role matches the user's role
  const hasAccess = normalizedAllowedRoles.some((allowedRole) => {
    // Direct exact match (most common case)
    if (userRole === allowedRole) {
      return true;
    }

    // Check against all role group variations
    for (const [groupKey, variations] of Object.entries(roleVariations)) {
      // If the allowed role matches this group
      if (variations.includes(allowedRole)) {
        // Check if user role also matches this group
        if (matchesRoleGroup(variations)) {
          return true;
        }
      }
    }

    // Fallback: flexible partial matching
    // Split by common delimiters and check word-by-word
    const allowedWords = allowedRole
      .split(/[\s-_]+/)
      .filter((w) => w.length > 0);
    const userWords = userRole.split(/[\s-_]+/).filter((w) => w.length > 0);

    // If all significant words from allowed role are in user role
    const significantWords = allowedWords.filter(
      (w) => !["the", "a", "an", "and", "or"].includes(w)
    );

    if (significantWords.length > 0) {
      const allWordsPresent = significantWords.every((word) =>
        userWords.some((uWord) => uWord.includes(word) || word.includes(uWord))
      );

      if (allWordsPresent) {
        return true;
      }
    }

    return false;
  });

  console.log("Access granted:", hasAccess);

  if (!hasAccess) {
    console.log("Access denied - redirecting to unauthorized");
    return <Navigate to="/unauthorized" replace />;
  }

  console.log("Access successful - rendering protected content");
  return children;
}
