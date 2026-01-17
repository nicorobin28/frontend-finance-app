import React, { useRef, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { ToastContainer } from "react-toastify";
import LoadingBar from "react-top-loading-bar";

// --- Import komponen dan halaman ---
import Layout from "./components/Layout";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import DashboardLayout from "./components/DashboardLayout";
import PrivateRoute from "./components/PrivateRoute";
import HomePage from "./pages/HomePage";
import RiwayatTransaksi from "./pages/RiwayatTransaksi";
import BerandaKosong from "./BerandaKosong";
import CategoryPage from "./pages/CategoryPage";
import { UserProvider } from "./lib/UserContext";
import ProfilePage from "./pages/ProfilePage";

const RouteChangeTracker = ({ loadingBarRef }) => {
  const location = useLocation();

  useEffect(() => {
    loadingBarRef.current?.continuousStart();

    const timer = setTimeout(() => loadingBarRef.current?.complete(), 500);
    return () => clearTimeout(timer);
  }, [location]);

  return null;
};

const App = () => {
  const loadingBarRef = useRef(null);

  return (
    <BrowserRouter>
      <UserProvider>
        {/* Progress Bar di atas halaman */}
        <LoadingBar color="#FFB823" ref={loadingBarRef} />

        {/* Deteksi perubahan route */}
        <RouteChangeTracker loadingBarRef={loadingBarRef} />

        {/* Toast Notification */}
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />

        {/* Routing utama */}
        <Routes>
          {/* Auth Layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Dashboard Layout (Private Route) */}
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route path="home" element={<HomePage />} />
              <Route path="category" element={<CategoryPage />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="riwayattransaksi" element={<RiwayatTransaksi />} />
            </Route>
          </Route>

          {/* Halaman Riwayat */}

          <Route path="/berandakosong" element={<BerandaKosong />} />
        </Routes>
      </UserProvider>
    </BrowserRouter>
  );
};

export default App;
