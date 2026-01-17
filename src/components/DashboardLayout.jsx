// layouts/DashboardLayout.jsx
import React from "react";
import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-[#F2FBD7]">
      <Navbar />
      <main className="flex-1 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
