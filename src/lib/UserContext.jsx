import React, { createContext, useContext, useState, useEffect } from "react";
import { useLocalStorage } from "react-use";
import { userDetail } from "./api/UserApi";

// Create Context
const UserContext = createContext();

// Custom Hook untuk menggunakan User Context
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
};

// Provider Component
export const UserProvider = ({ children }) => {
  const [name, setName] = useState("");
  const [balance, setBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [token] = useLocalStorage("token", "");

  // Fetch user detail
  const fetchUserDetail = async () => {
    try {
      setIsLoading(true);
      const response = await userDetail(token);
      const responseBody = await response.json();
      if (response.status === 200) {
        setName(responseBody.data.name);
      }
    } catch (error) {
      console.error("Error fetching user detail:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Update balance from HomePage or other components
  const updateBalance = (newBalance) => {
    setBalance(newBalance);
  };

  // Fetch user detail on mount
  useEffect(() => {
    if (token) {
      fetchUserDetail();
    }
  }, [token]);

  const value = {
    name,
    setName,
    balance,
    setBalance: updateBalance,
    isLoading,
    fetchUserDetail,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
