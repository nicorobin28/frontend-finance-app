// pages/RiwayatTransaksi.jsx
import React, { useState, useEffect } from "react";
import Navbar from "../Navbar";
import {
  LuArrowDownUp,
  LuArrowDown,
  LuArrowUp,
  LuSearch,
  LuFilter,
  LuTrash2,
  LuX,
  LuCheck,
  LuCalendar,
} from "react-icons/lu";
import {
  FaWallet,
  FaCar,
  FaShoppingCart,
  FaUtensils,
  FaHome,
  FaGraduationCap,
  FaHeartbeat,
  FaGamepad,
  FaBriefcase,
  FaGift,
  FaMoneyBillWave,
  FaEdit,
} from "react-icons/fa";
import { useLocalStorage } from "react-use";
import {
  getAllTransactions,
  updateTransaction,
  deleteTransaction,
} from "../lib/api/TransactionApi";
import { getAllCategories } from "../lib/api/CategoryApi";
import { formatRupiah } from "../components/RupiahFormat";

const RiwayatTransaksi = () => {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [editFormData, setEditFormData] = useState({
    categoryId: "",
    type: "",
    amount: "",
    note: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [token] = useLocalStorage("token", "");

  // Category icons mapping
  const categoryIcons = {
    Gaji: FaBriefcase,
    Bonus: FaGift,
    Investasi: FaMoneyBillWave,
    Bisnis: FaWallet,
    Transport: FaCar,
    Makanan: FaUtensils,
    Belanja: FaShoppingCart,
    Rumah: FaHome,
    Pendidikan: FaGraduationCap,
    Kesehatan: FaHeartbeat,
    Hiburan: FaGamepad,
    Lainnya: FaWallet,
  };

  // Fetch transactions
  const fetchTransactions = async () => {
    setIsLoading(true);
    setError("");
    try {
      const result = await getAllTransactions(token);
      if (result.success) {
        setTransactions(result.data);
        applyFilter(result.data, activeFilter, searchQuery);
      } else {
        setError(result.error);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
      setError("Gagal memuat transaksi");
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const result = await getAllCategories(token);
      if (result.success) {
        setCategories(result.data);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // Apply filter
  const applyFilter = (data, filter, search) => {
    let filtered = [...data];

    // Filter by type
    if (filter === "INCOME") {
      filtered = filtered.filter((t) => t.type === "INCOME");
    } else if (filter === "EXPENSE") {
      filtered = filtered.filter((t) => t.type === "EXPENSE");
    }

    // Filter by search
    if (search) {
      filtered = filtered.filter((t) => {
        const noteMatch =
          t.note?.toLowerCase().includes(search.toLowerCase()) || false;
        const categoryMatch =
          t.category?.name?.toLowerCase().includes(search.toLowerCase()) ||
          false;
        return noteMatch || categoryMatch;
      });
    }

    // Sort by date (newest first)
    filtered.sort(
      (a, b) =>
        new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date)
    );

    setFilteredTransactions(filtered);
  };

  // Handle filter change
  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    applyFilter(transactions, filter, searchQuery);
  };

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    applyFilter(transactions, activeFilter, query);
  };

  // Open edit modal
  const handleEdit = (transaction) => {
    setSelectedTransaction(transaction);
    setEditFormData({
      categoryId: transaction.categoryId || transaction.category?.id,
      type: transaction.type,
      amount: transaction.amount.toString(),
      note: transaction.note,
    });
    setShowEditModal(true);
    setError("");
  };

  // Handle edit form change
  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle amount change
  const handleAmountChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setEditFormData((prev) => ({
      ...prev,
      amount: value,
    }));
  };

  // Format display amount
  const formatDisplayAmount = (value) => {
    if (!value) return "";
    return new Intl.NumberFormat("id-ID").format(value);
  };

  // Submit edit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const updateData = {
        type: editFormData.type,
        amount: parseInt(editFormData.amount),
        note: editFormData.note,
      };

      console.log(selectedTransaction);

      const result = await updateTransaction(
        token,
        selectedTransaction.category.id,
        selectedTransaction.id,
        updateData
      );

      if (result.success) {
        setShowEditModal(false);
        await fetchTransactions();
      } else {
        setError(result.error);
      }
    } catch (error) {
      console.error("Error updating transaction:", error);
      setError("Gagal mengubah transaksi");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete
  const handleDelete = (transaction) => {
    setSelectedTransaction(transaction);
    setShowDeleteModal(true);
    setError("");
  };

  // Confirm delete
  const confirmDelete = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      const result = await deleteTransaction(token, selectedTransaction.id);

      if (result.success) {
        setShowDeleteModal(false);
        await fetchTransactions();
      } else {
        setError(result.error);
      }
    } catch (error) {
      console.error("Error deleting transaction:", error);
      setError("Gagal menghapus transaksi");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get icon for category
  const getCategoryIcon = (categoryName) => {
    const IconComponent = categoryIcons[categoryName] || FaWallet;
    return IconComponent;
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return date.toLocaleDateString("id-ID", options);
  };

  useEffect(() => {
    fetchTransactions();
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-[#437057] font-bold text-2xl md:text-3xl mb-6">
            Riwayat Transaksi
          </h1>

          {/* Filters and Search */}
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
            {/* Filter Buttons */}
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => handleFilterChange("ALL")}
                className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2 ${
                  activeFilter === "ALL"
                    ? "bg-[#437057] text-white shadow-lg"
                    : "bg-[#437057]/10 text-[#437057] hover:bg-[#437057]/20"
                }`}
              >
                <LuArrowDownUp />
                Semua
              </button>
              <button
                onClick={() => handleFilterChange("INCOME")}
                className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2 ${
                  activeFilter === "INCOME"
                    ? "bg-[#437057] text-white shadow-lg"
                    : "bg-[#437057]/10 text-[#437057] hover:bg-[#437057]/20"
                }`}
              >
                <LuArrowDown />
                Pemasukan
              </button>
              <button
                onClick={() => handleFilterChange("EXPENSE")}
                className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2 ${
                  activeFilter === "EXPENSE"
                    ? "bg-[#CF3737] text-white shadow-lg"
                    : "bg-[#CF3737]/10 text-[#CF3737] hover:bg-[#CF3737]/20"
                }`}
              >
                <LuArrowUp />
                Pengeluaran
              </button>
            </div>

            {/* Search Bar */}
            <div className="flex-1 relative">
              <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Cari transaksi..."
                className="w-full pl-11 pr-4 py-2 border-2 border-gray-200 rounded-xl outline-none focus:border-[#437057] transition-colors"
              />
            </div>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Total Transaksi</p>
              <p className="text-2xl font-bold text-[#437057]">
                {filteredTransactions.length}
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Pemasukan</p>
              <p className="text-2xl font-bold text-green-600">
                {filteredTransactions.filter((t) => t.type === "INCOME").length}
              </p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-xl col-span-2 md:col-span-1">
              <p className="text-sm text-gray-600 mb-1">Pengeluaran</p>
              <p className="text-2xl font-bold text-red-600">
                {
                  filteredTransactions.filter((t) => t.type === "EXPENSE")
                    .length
                }
              </p>
            </div>
          </div>
        </div>

        {/* Error Alert */}
        {error && !showEditModal && !showDeleteModal && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-6">
            <p className="text-red-700 flex items-center gap-2">
              <span>⚠️</span> {error}
            </p>
          </div>
        )}

        {/* Transactions List */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-[#437057] border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-600">Memuat transaksi...</p>
              </div>
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="p-6 bg-gray-100 rounded-full">
                  <LuFilter className="text-gray-400 text-5xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">
                  Tidak Ada Transaksi
                </h3>
                <p className="text-gray-600 max-w-md">
                  {searchQuery
                    ? "Tidak ada transaksi yang cocok dengan pencarian Anda"
                    : activeFilter === "ALL"
                    ? "Belum ada transaksi yang tercatat"
                    : `Belum ada transaksi ${
                        activeFilter === "INCOME" ? "pemasukan" : "pengeluaran"
                      }`}
                </p>
              </div>
            </div>
          ) : (
            filteredTransactions.map((transaction) => {
              const Icon = getCategoryIcon(transaction.category?.name);
              const isIncome = transaction.type === "INCOME";

              return (
                <div
                  key={transaction.id}
                  className="bg-white rounded-xl shadow-md p-4 md:p-5 hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-4">
                    {/* Left Section */}
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div
                        className={`p-3 rounded-xl ${
                          isIncome ? "bg-[#437057]/10" : "bg-[#CF3737]/10"
                        }`}
                      >
                        <Icon
                          className={`text-2xl ${
                            isIncome ? "text-[#437057]" : "text-[#CF3737]"
                          }`}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-800 truncate">
                            {transaction.note}
                          </h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              isIncome
                                ? "bg-[#437057] text-white"
                                : "bg-[#CF3737] text-white"
                            }`}
                          >
                            {transaction.category?.name || "Tanpa Kategori"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <LuCalendar className="text-xs" />
                          <p>
                            {formatDate(
                              transaction.createdAt || transaction.date
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p
                          className={`text-lg md:text-xl font-bold ${
                            isIncome ? "text-[#437057]" : "text-[#CF3737]"
                          }`}
                        >
                          {isIncome ? "+" : "-"}{" "}
                          {formatRupiah(transaction.amount)}
                        </p>
                        <p
                          className={`text-xs font-medium ${
                            isIncome ? "text-[#437057]" : "text-[#CF3737]"
                          }`}
                        >
                          {isIncome ? "Pemasukan" : "Pengeluaran"}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(transaction)}
                          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(transaction)}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                          title="Hapus"
                        >
                          <LuTrash2 />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Edit Transaksi</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <LuX className="text-xl" />
                </button>
              </div>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                  <p className="text-red-700 text-sm">⚠️ {error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catatan / Deskripsi
                </label>
                <input
                  type="text"
                  name="note"
                  value={editFormData.note}
                  onChange={handleEditFormChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jumlah (Rp)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                    Rp
                  </span>
                  <input
                    type="text"
                    value={formatDisplayAmount(editFormData.amount)}
                    onChange={handleAmountChange}
                    className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-blue-500 transition-colors text-lg font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kategori
                </label>
                <select
                  name="categoryId"
                  value={editFormData.categoryId}
                  onChange={handleEditFormChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipe
                </label>
                <select
                  name="type"
                  value={editFormData.type}
                  onChange={handleEditFormChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors"
                >
                  <option value="INCOME">Pemasukan</option>
                  <option value="EXPENSE">Pengeluaran</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  disabled={isSubmitting}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <LuCheck />
                      Simpan
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-scale-in">
            <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Hapus Transaksi</h2>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <LuX className="text-xl" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                  <p className="text-red-700 text-sm">⚠️ {error}</p>
                </div>
              )}

              <div className="text-center py-4">
                <div className="p-4 bg-red-100 rounded-full inline-block mb-4">
                  <LuTrash2 className="text-red-600 text-3xl" />
                </div>
                <p className="text-gray-700 text-lg mb-2">
                  Apakah Anda yakin ingin menghapus transaksi ini?
                </p>
                <div className="bg-gray-50 p-4 rounded-xl mt-4">
                  <p className="font-bold text-gray-900">
                    {selectedTransaction?.note}
                  </p>
                  <p className="text-2xl font-bold text-[#437057] mt-2">
                    {formatRupiah(selectedTransaction?.amount)}
                  </p>
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  Tindakan ini tidak dapat dibatalkan
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  disabled={isSubmitting}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Menghapus...
                    </>
                  ) : (
                    <>
                      <LuTrash2 />
                      Hapus
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default RiwayatTransaksi;
