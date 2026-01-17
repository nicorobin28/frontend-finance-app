import React, { useState, useEffect, useCallback } from "react";
import { FaCircleUser, FaPlus } from "react-icons/fa6";
import { BsArrowDownSquareFill } from "react-icons/bs";
import SummaryCard from "../components/SummaryCard";
import PopupTransaction from "../components/PopupTransaction";
import { useEffectOnce, useLocalStorage } from "react-use";
import { userDetail } from "../lib/api/UserApi";
import {
  getAllExpense,
  getAllIncome,
  getExpenseThisMonth,
  getFinancialStatus,
} from "../lib/api/TransactionApi";
import { formatRupiah } from "../components/RupiahFormat";
import DonutChart from "../components/DonutChart";

const HomePage = () => {
  // State Management
  const [animatedWidth, setAnimatedWidth] = useState(0);
  const [popupType, setPopupType] = useState(null);
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [statusFinancial, setStatusFinancial] = useState("");
  const [monthlyFinance, setMonthlyFinance] = useState({
    income: 0,
    expense: 0,
  });
  const [analythic, setAnalythic] = useState({
    income: 0,
    expense: 0,
    status: "",
  });

  const [token] = useLocalStorage("token", "");

  // Computed Values
  const percentage = Math.min(
    (analythic.expense / analythic.income) * 100 || 0,
    100
  );
  const balance = monthlyFinance.income - monthlyFinance.expense;
  const isBalancePositive = balance >= 0;

  // API Calls
  const fetchUserDetail = useCallback(async () => {
    try {
      const response = await userDetail(token);
      const responseBody = await response.json();
      if (response.status === 200) {
        setName(responseBody.data.name);
      }
    } catch (error) {
      console.error("Error fetching user detail:", error);
    }
  }, [token]);

  const fetchAnalythicsFinancial = useCallback(async () => {
    try {
      const statusFinance = await getFinancialStatus(token);
      setStatusFinancial(statusFinance.data.status);
      console.log(statusFinancial)
      const response = await getExpenseThisMonth(token);
      setAnalythic((prev) => ({
        ...prev,
        ...response,
      }));
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
  }, [token]);

  const fetchMonthlyFinance = useCallback(async () => {
    try {
      const income = await getAllIncome(token);
      const expense = await getAllExpense(token);
      setMonthlyFinance({
        income: income || 0,
        expense: expense || 0,
      });
    } catch (error) {
      console.error("Error fetching monthly finance:", error);
    }
  }, [token]);

  // Initialize Data
  useEffectOnce(() => {
    const fetchAllData = async () => {
      setIsLoading(true);
      await Promise.all([
        fetchUserDetail(),
        fetchAnalythicsFinancial(),
        fetchMonthlyFinance(),
      ]);
      setIsLoading(false);
    };
    fetchAllData();
  });

  // Animate Progress Bar
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedWidth(percentage);
    }, 300);
    return () => clearTimeout(timer);
  }, [percentage]);

  // Handle Popup
  const handlePopupToggle = (type) => {
    setPopupType((prev) => (prev === type ? null : type));
  };

  const handleTransactionComplete = (success) => {
    setPopupType(null);
    // Refresh data after transaction if success
    if (success) {
      fetchAnalythicsFinancial();
      fetchMonthlyFinance();
    }
  };

  // Get greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Selamat Pagi";
    if (hour < 15) return "Selamat Siang";
    if (hour < 18) return "Selamat Sore";
    return "Selamat Malam";
  };

  return (
    <div className="relative min-h-screen">
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-[#437057] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[#437057] font-medium">Memuat data...</p>
          </div>
        </div>
      )}

      {/* Header Section with Gradient */}
      <section className="bg-gradient-to-r from-[#437057] to-[#5a8f6f] pt-8 pb-20 px-4 md:px-8 rounded-b-[2rem] shadow-lg">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Header */}
          <div className="flex items-center gap-4 mb-6 animate-fade-in">
            <div className="relative">
              <FaCircleUser className="text-[60px] text-white drop-shadow-lg" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
            </div>
            <div className="text-white">
              <p className="text-sm md:text-base opacity-90">
                {getGreeting()},
              </p>
              <h1 className="font-bold text-2xl md:text-3xl drop-shadow-md">
                {name || "Pengguna"}
              </h1>
            </div>
          </div>

          {/* Quick Balance Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 shadow-xl">
            <p className="text-white/80 text-sm mb-2">Total Saldo</p>
            <div className="flex items-baseline gap-2">
              <h2 className="text-white font-bold text-3xl md:text-4xl">
                {formatRupiah(balance)}
              </h2>
              <span
                className={`text-sm px-2 py-1 rounded-full ${
                  isBalancePositive
                    ? "bg-green-400/30 text-green-100"
                    : "bg-red-400/30 text-red-100"
                }`}
              >
                {isBalancePositive ? "Surplus" : "Defisit"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Cards Grid */}
      <section className="max-w-7xl mx-auto mt-12 px-4 md:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Card Saldo Detail */}
          <SummaryCard
            title="Detail Saldo"
            className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-[#437057] rounded-lg">
                    <BsArrowDownSquareFill className="text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Pemasukan</p>
                    <p className="font-bold text-[#437057] text-lg">
                      {formatRupiah(monthlyFinance.income)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-[#CF3737] rounded-lg">
                    <BsArrowDownSquareFill className="text-white text-xl rotate-180" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Pengeluaran</p>
                    <p className="font-bold text-[#CF3737] text-lg">
                      {formatRupiah(monthlyFinance.expense)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SummaryCard>

          {/* Card Pengeluaran Bulan Ini */}
          <SummaryCard
            title="Pengeluaran Bulan Ini"
            className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="space-y-4">
              <p className="text-center text-3xl font-bold text-[#437057]">
                {formatRupiah(analythic.expense)}
              </p>

              <div>
                <div className="relative bg-gray-200 h-3 rounded-full mb-3 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#437057] to-[#5a8f6f] rounded-full transition-all duration-1000 ease-out shadow-lg"
                    style={{ width: `${animatedWidth}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </div>
                </div>

                <div className="flex justify-between text-xs text-gray-600">
                  <span>{formatRupiah(0)}</span>
                  <span className="font-semibold">
                    {percentage.toFixed(1)}%
                  </span>
                  <span>{formatRupiah(analythic.income)}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  dari target pemasukan bulanan
                </p>
              </div>
            </div>
          </SummaryCard>

          {/* Card Status Keuangan */}
          <SummaryCard
            title="Status Keuangan"
            className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="flex flex-col items-center justify-center">
              <DonutChart
                income={analythic.income ?? 0}
                expense={analythic.expense ?? 0}
              />

              <div className="mt-4 w-full space-y-2">
                <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#437057] rounded-full"></div>
                    <span className="text-sm text-gray-700">Pemasukan</span>
                  </div>
                  <span className="font-bold text-[#437057]">
                    {analythic.income
                      ? (
                          (analythic.income /
                            (analythic.income + analythic.expense)) *
                          100
                        ).toFixed(0)
                      : 0}
                    %
                  </span>
                </div>

                <div className="flex items-center justify-between p-2 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#CF3737] rounded-full"></div>
                    <span className="text-sm text-gray-700">Pengeluaran</span>
                  </div>
                  <span className="font-bold text-[#CF3737]">
                    {analythic.expense
                      ? (
                          (analythic.expense /
                            (analythic.income + analythic.expense)) *
                          100
                        ).toFixed(0)
                      : 0}
                    %
                  </span>
                </div>

                <div className="pt-2 text-center">
                  <span className="text-xs text-gray-500">Status: </span>
                  <span
                    className={`font-bold text-sm ${
                      analythic.income > analythic.expense
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {statusFinancial}
                  </span>
                </div>
              </div>
            </div>
          </SummaryCard>
        </div>
      </section>

      {/* Floating Action Button with Animation */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => handlePopupToggle("menu")}
          className={`h-14 w-14 bg-gradient-to-r from-[#437057] to-[#5a8f6f] rounded-full flex justify-center items-center cursor-pointer shadow-2xl hover:shadow-[#437057]/50 transition-all duration-300 transform hover:scale-110 ${
            popupType === "menu" ? "rotate-45" : ""
          }`}
        >
          <FaPlus className="text-white text-2xl" />
        </button>
      </div>

      {/* Popup Menu with Modern Design */}
      {popupType === "menu" && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-20 animate-fade-in"
          onClick={() => setPopupType(null)}
        >
          <div
            className="bg-white rounded-3xl p-6 flex flex-col gap-4 w-[90%] max-w-xs shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-center font-bold text-gray-800 text-lg mb-2">
              Pilih Transaksi
            </h3>

            <button
              onClick={() => handlePopupToggle("income")}
              className="bg-gradient-to-r from-[#437057] to-[#5a8f6f] text-white py-3 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-medium"
            >
              Input Pemasukan
            </button>

            <button
              onClick={() => handlePopupToggle("outcome")}
              className="bg-gradient-to-r from-[#CF3737] to-[#e74c3c] text-white py-3 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-medium"
            >
              Input Pengeluaran
            </button>

            <button
              onClick={() => setPopupType(null)}
              className="text-gray-500 py-2 hover:text-gray-700 transition-colors"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Transaction Popups */}
      {popupType === "income" && (
        <PopupTransaction type="income" onClose={handleTransactionComplete} />
      )}
      {popupType === "outcome" && (
        <PopupTransaction type="outcome" onClose={handleTransactionComplete} />
      )}

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-in-out;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
