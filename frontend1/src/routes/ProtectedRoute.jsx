// import { Navigate } from "react-router-dom";

// const ProtectedRoute = ({ children, allowedRole }) => {
//   const token =
//     localStorage.getItem("token") || sessionStorage.getItem("token");

//   const role =
//     localStorage.getItem("role") || sessionStorage.getItem("role");

//   // ❌ Not logged in
//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   // ❌ Logged in but wrong role
//   if (allowedRole && role !== allowedRole) {
//     return <Navigate to="/" replace />; // 🔥 IMPORTANT CHANGE
//   }

//   // ✅ Authorized
//   return children;
// };

// export default ProtectedRoute;




import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const role =
    localStorage.getItem("role") ||
    sessionStorage.getItem("role");

  /* ===============================
     NOT LOGGED IN
  =============================== */
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  /* ===============================
     LOGGED IN BUT WRONG ROLE
  =============================== */
  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/login" replace />;
  }

  /* ===============================
     AUTHORIZED
  =============================== */
  return children;
};

export default ProtectedRoute;
