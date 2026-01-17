import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaCircleUser } from "react-icons/fa6";
import { HiMenuAlt3 } from "react-icons/hi";
import {
  FiChevronRight,
  FiHome,
  FiClock,
  FiUser,
  FiLogOut,
  FiTag,
} from "react-icons/fi";
import { useLocalStorage } from "react-use";
import { userDetail, userLogout } from "./lib/api/UserApi";
import logo from "./assets/logo.png";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userData, setUserData] = useState({
    name: "Loading...",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [token, setToken, removeToken] = useLocalStorage("token", "");

  // Fetch user data from API
  const fetchUserData = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    setIsLoading(true);
    try {
      const response = await userDetail(token);
      const data = await response.json();

      if (response.ok) {
        setUserData({
          name: data.data.name,
          email: data.data.email,
        });
      } else {
        console.error("Failed to fetch user data:", data.error);
        // If unauthorized, redirect to login
        if (response.status === 401) {
          removeToken();
          navigate("/login");
        }
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle logout
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await userLogout(token);
      removeToken();
      navigate("/");
    } catch (error) {
      console.error("Error logging out:", error);
      // Force logout anyway
      removeToken();
      navigate("/login");
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [token]);

  const navigation = [
    { id: 1, name: "Beranda", path: "/dashboard/home", icon: FiHome },
    {
      id: 2,
      name: "Riwayat Transaksi",
      path: "/dashboard/riwayattransaksi",
      icon: FiClock,
    },
    {
      id: 3,
      name: "Kategori",
      path: "/dashboard/category",
      icon: FiTag,
    },
  ];

  // Menu tambahan untuk sidebar mobile
  const additionalMenus = [
    { id: 4, name: "Profil", path: "/dashboard/profile", icon: FiUser },
  ];

  const allMenus = [...navigation, ...additionalMenus];

  const handleMenuClick = () => {
    setSidebarOpen(false);
  };

  return (
    <>
      <nav className="bg-[#437057] w-full flex items-center justify-between px-4 md:px-8 py-3 shadow-md">
        {/* LEFT SIDE (Logo + Title) */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-10 h-10 rounded-md" />
          <h1 className="text-[#FFB823] font-bold text-lg md:text-2xl">
            Money{" "}
            <span className="text-white font-bold text-lg md:text-2xl">
              Management
            </span>
          </h1>
        </div>

        {/* DESKTOP NAVIGATION */}
        <ul className="hidden md:flex items-center gap-8">
          {navigation.map((nav) => {
            const isActive = location.pathname === nav.path;
            return (
              <li key={nav.id}>
                <Link
                  to={nav.path}
                  className={`font-medium transition-colors ${
                    isActive
                      ? "text-[#FFB823]"
                      : "text-white hover:text-[#FFB823]"
                  }`}
                >
                  {nav.name}
                </Link>
              </li>
            );
          })}
          <li>
            <Link to={"/dashboard/profile"}>
              <FaCircleUser className="text-2xl text-white cursor-pointer hover:text-[#FFB823] transition-colors" />
            </Link>
          </li>
        </ul>

        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setSidebarOpen(true)}
        >
          <HiMenuAlt3 />
        </button>
      </nav>

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 transform transition-transform duration-300 md:hidden ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="bg-gradient-to-br from-[#437057] to-[#5a8f6f] p-6 relative">
          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute top-4 left-4 text-white hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <FiChevronRight className="w-6 h-6" />
          </button>

          <div className="flex flex-col items-center mt-8">
            {/* Avatar */}
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-3">
              <FaCircleUser className="text-4xl text-white" />
            </div>

            {/* User Info */}
            {isLoading ? (
              <div className="flex flex-col items-center gap-2">
                <div className="w-32 h-4 bg-white/30 rounded animate-pulse"></div>
                <div className="w-24 h-3 bg-white/20 rounded animate-pulse"></div>
              </div>
            ) : (
              <>
                <h2 className="text-white/90 text-sm mb-1">Selamat datang</h2>
                <h3 className="text-white text-xl font-bold mb-1">
                  {userData.name}
                </h3>
                <p className="text-white/80 text-xs">{userData.email}</p>
              </>
            )}
          </div>
        </div>

        {/* Menu Items */}
        <div
          className="px-4 py-6 flex-1 overflow-y-auto"
          style={{ maxHeight: "calc(100vh - 280px)" }}
        >
          {allMenus.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={handleMenuClick}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all ${
                  isActive
                    ? "bg-[#437057] text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? "text-[#FFB823]" : "text-gray-600"
                  }`}
                />
                <span className="font-medium flex-1 text-left">
                  {item.name}
                </span>
                {isActive && (
                  <div className="w-2 h-2 bg-[#FFB823] rounded-full animate-pulse" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 font-medium"
          >
            {isLoggingOut ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Logging out...</span>
              </>
            ) : (
              <>
                <FiLogOut className="w-5 h-5" />
                <span>Keluar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
