import { Outlet, useLocation } from "react-router";
import LoadingBar from "react-top-loading-bar";
import React, { useRef, useEffect } from "react";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
      <Outlet />
    </div>
  );
};

export default Layout;
