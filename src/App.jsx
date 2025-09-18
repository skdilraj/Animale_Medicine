import React from 'react';
import { Routes, Route, Navigate,useLocation  } from 'react-router-dom';
import Home from './Pages/Home';
import Login from './Pages/Login';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Register from './pages/Register';
import Desease from './Pages/Desease';
import Medicines from './Pages/Medicines';
// import Dashboard from './pages/Dashboard';
// import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const location = useLocation();
  const hideNavbarFooter = location.pathname === '/login'|| location.pathname === '/register' ;
  return (
    <>
     {!hideNavbarFooter && <Navbar />}
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/desease" element={<Desease />} />
      <Route path="/medicines" element={<Medicines />} />
      {/* Protected Routes */}
      {/* <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      /> */}

      {/* Catch-all Route (Optional) */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
    {!hideNavbarFooter && <Footer />}
    </>
  );
}

export default App;
