// components/PopupTransaction.jsx
import React, { useState, useEffect } from "react";
import {
  FaTimes,
  FaMoneyBillWave,
  FaShoppingCart,
  FaPlus,
  FaTag,
  FaCheck,
} from "react-icons/fa";
import { useLocalStorage } from "react-use";

const PopupTransaction = ({ type, onClose }) => {
  const [formData, setFormData] = useState({
    note: "",
    amount: "",
    categoryId: "",
  });
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const [token] = useLocalStorage("token", "");
  const API_CATEGORY_URL = "http://localhost:3000/api/category";
  const API_TRANSACTION_URL = "http://localhost:3000/api/transaction";

  // Fetch categories from backend
  const fetchCategories = async () => {
    setIsLoadingCategories(true);
    try {
      const response = await fetch(API_CATEGORY_URL, {
        method: "GET",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (response.ok) {
        setCategories(data.data || []);
      } else {
        console.error("Failed to fetch categories:", data.error);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  // Create new category
  const handleCreateCategory = async (e) => {
    e.preventDefault();

    if (!newCategoryName.trim()) {
      setCategoryError("Nama kategori tidak boleh kosong");
      return;
    }

    setIsSubmitting(true);
    setCategoryError("");

    try {
      const response = await fetch(API_CATEGORY_URL, {
        method: "POST",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: newCategoryName.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        // Refresh categories and select the new one
        await fetchCategories();
        setFormData((prev) => ({ ...prev, categoryId: data.data.id }));
        setShowAddCategory(false);
        setNewCategoryName("");
      } else {
        setCategoryError(data.error || "Gagal menambahkan kategori");
      }
    } catch (error) {
      console.error("Error creating category:", error);
      setCategoryError("Terjadi kesalahan saat menambahkan kategori");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
    if (submitError) {
      setSubmitError("");
    }
  };

  // Handle category selection
  const handleCategorySelect = (categoryId) => {
    setFormData((prev) => ({
      ...prev,
      categoryId: categoryId,
    }));
    if (errors.categoryId) {
      setErrors((prev) => ({
        ...prev,
        categoryId: "",
      }));
    }
  };

  // Format currency input
  const handleAmountChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setFormData((prev) => ({
      ...prev,
      amount: value,
    }));
    if (errors.amount) {
      setErrors((prev) => ({
        ...prev,
        amount: "",
      }));
    }
    if (submitError) {
      setSubmitError("");
    }
  };

  // Format display amount
  const formatDisplayAmount = (value) => {
    if (!value) return "";
    return new Intl.NumberFormat("id-ID").format(value);
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.note.trim()) {
      newErrors.note = "Catatan transaksi harus diisi";
    }

    if (!formData.amount || formData.amount === "0") {
      newErrors.amount = "Jumlah harus lebih dari 0";
    }

    if (!formData.categoryId) {
      newErrors.categoryId = "Pilih kategori transaksi";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      // Prepare transaction data
      const transactionData = {
        type: type === "income" ? "INCOME" : "EXPENSE",
        amount: parseInt(formData.amount),
        note: formData.note.trim(),
      };

      // Send to API with categoryId in URL
      const response = await fetch(
        `${API_TRANSACTION_URL}/${formData.categoryId}`,
        {
          method: "POST",
          headers: {
            Authorization: token,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(transactionData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // Success - close popup and refresh parent
        console.log("Transaction created successfully:", data);
        onClose(true); // Pass true to indicate success
      } else {
        // Show error from API
        setSubmitError(data.error || "Gagal menyimpan transaksi");
      }
    } catch (error) {
      console.error("Error submitting transaction:", error);
      setSubmitError("Terjadi kesalahan saat menyimpan transaksi");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && !showAddCategory) {
      onClose(false);
    }
  };

  // Prevent body scroll when popup is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    fetchCategories();
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const isIncome = type === "income";
  const accentColor = isIncome ? "bg-[#437057]" : "bg-[#CF3737]";
  const hoverColor = isIncome ? "hover:bg-[#365c46]" : "hover:bg-[#b32f2f]";

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`${accentColor} text-white p-6 rounded-t-2xl relative`}>
          <button
            onClick={() => onClose(false)}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Close"
          >
            <FaTimes className="text-xl" />
          </button>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-xl">
              {isIncome ? (
                <FaMoneyBillWave className="text-2xl" />
              ) : (
                <FaShoppingCart className="text-2xl" />
              )}
            </div>
            <div>
              <p className="text-sm opacity-90">Tambah Transaksi</p>
              <h2 className="font-bold text-2xl">
                {isIncome ? "Pemasukan" : "Pengeluaran"}
              </h2>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Submit Error Alert */}
          {submitError && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
              <p className="text-red-700 text-sm flex items-center gap-2">
                <span>⚠️</span> {submitError}
              </p>
            </div>
          )}

          {/* Note Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Catatan / Deskripsi
            </label>
            <input
              type="text"
              name="note"
              value={formData.note}
              onChange={handleInputChange}
              placeholder={
                isIncome ? "Contoh: Gaji Bulanan" : "Contoh: Belanja Bulanan"
              }
              className={`w-full border-2 ${
                errors.note ? "border-red-500" : "border-gray-200"
              } rounded-xl px-4 py-3 outline-none focus:border-[#437057] transition-colors`}
            />
            {errors.note && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <span>⚠️</span> {errors.note}
              </p>
            )}
          </div>

          {/* Amount Input */}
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
                name="amount"
                value={formatDisplayAmount(formData.amount)}
                onChange={handleAmountChange}
                placeholder="0"
                className={`w-full border-2 ${
                  errors.amount ? "border-red-500" : "border-gray-200"
                } rounded-xl pl-12 pr-4 py-3 outline-none focus:border-[#437057] transition-colors text-lg font-semibold`}
              />
            </div>
            {errors.amount && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <span>⚠️</span> {errors.amount}
              </p>
            )}
          </div>

          {/* Category Selection */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-gray-700">
                Kategori
              </label>
              <button
                type="button"
                onClick={() => setShowAddCategory(true)}
                className="text-[#437057] text-sm font-medium flex items-center gap-1 hover:underline"
              >
                <FaPlus className="text-xs" />
                Tambah Baru
              </button>
            </div>

            {isLoadingCategories ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-8 h-8 border-3 border-[#437057] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : categories.length === 0 ? (
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <FaTag className="text-gray-400 text-3xl mx-auto mb-2" />
                <p className="text-gray-600 text-sm mb-3">Belum ada kategori</p>
                <button
                  type="button"
                  onClick={() => setShowAddCategory(true)}
                  className="bg-[#437057] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#365c46] transition-colors"
                >
                  Tambah Kategori Pertama
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto">
                {categories.map((category) => {
                  const isSelected = formData.categoryId === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleCategorySelect(category.id)}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                        isSelected
                          ? `${accentColor} text-white border-transparent shadow-lg scale-105`
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <FaTag className="text-sm" />
                        <span className="font-medium text-sm truncate">
                          {category.name}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {errors.categoryId && (
              <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                <span>⚠️</span> {errors.categoryId}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => onClose(false)}
              disabled={isSubmitting}
              className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex-1 ${accentColor} ${hoverColor} text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center justify-center gap-2`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Menyimpan...
                </>
              ) : (
                <>
                  <FaCheck />
                  Simpan
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Add Category Modal */}
      {showAddCategory && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[60] p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowAddCategory(false);
              setNewCategoryName("");
              setCategoryError("");
            }
          }}
        >
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl animate-scale-in">
            <div className="bg-gradient-to-r from-[#437057] to-[#5a8f6f] text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">Tambah Kategori</h3>
                <button
                  onClick={() => {
                    setShowAddCategory(false);
                    setNewCategoryName("");
                    setCategoryError("");
                  }}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <FaTimes className="text-lg" />
                </button>
              </div>
            </div>

            <form onSubmit={handleCreateCategory} className="p-6 space-y-4">
              {categoryError && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                  <p className="text-red-700 text-sm">⚠️ {categoryError}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Kategori
                </label>
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Contoh: Gaji, Makanan, Transport"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#437057] transition-colors"
                  autoFocus
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddCategory(false);
                    setNewCategoryName("");
                    setCategoryError("");
                  }}
                  disabled={isSubmitting}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !newCategoryName.trim()}
                  className="flex-1 bg-gradient-to-r from-[#437057] to-[#5a8f6f] text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <FaCheck />
                      Simpan
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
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
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }

        /* Custom scrollbar */
        .max-h-\[90vh\]::-webkit-scrollbar,
        .max-h-48::-webkit-scrollbar {
          width: 6px;
        }

        .max-h-\[90vh\]::-webkit-scrollbar-track,
        .max-h-48::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }

        .max-h-\[90vh\]::-webkit-scrollbar-thumb,
        .max-h-48::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 10px;
        }

        .max-h-\[90vh\]::-webkit-scrollbar-thumb:hover,
        .max-h-48::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};

export default PopupTransaction;
