// import { Navigate } from 'react-router-dom';

// const ProtectedRoute = ({ children, adminOnly = false }) => {
//   const isLoggedIn = !!localStorage.getItem('userRole');
//   const userRole = localStorage.getItem('userRole');

//   if (!isLoggedIn) {
//     return <Navigate to="/login" />;
//   }

//   if (adminOnly && userRole !== 'admin') {
//     return <Navigate to="/" />;
//   }

//   return children;
// };

// export default ProtectedRoute;
