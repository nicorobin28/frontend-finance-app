import React from "react";
import { Outlet, Navigate } from "react-router";

const PrivateRoute = () => {
  const token = localStorage.getItem("token");

  return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default PrivateRoute;
