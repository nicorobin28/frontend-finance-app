// pages/CategoryPage.jsx
import React, { useState, useEffect } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaTag,
  FaCheck,
} from "react-icons/fa";
import { useLocalStorage } from "react-use";

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [token] = useLocalStorage("token", "");

  const API_BASE_URL = "http://localhost:3000/api/category";

  // Fetch all categories
  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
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
        setError(data.error || "Gagal memuat kategori");
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      setError("Terjadi kesalahan saat memuat kategori");
    } finally {
      setIsLoading(false);
    }
  };

  // Create category
  const handleCreateCategory = async (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      setError("Nama kategori tidak boleh kosong");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: categoryName.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        await fetchCategories();
        setShowAddModal(false);
        setCategoryName("");
      } else {
        setError(data.error || "Gagal menambahkan kategori");
      }
    } catch (error) {
      console.error("Error creating category:", error);
      setError("Terjadi kesalahan saat menambahkan kategori");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update category
  const handleUpdateCategory = async (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      setError("Nama kategori tidak boleh kosong");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/${selectedCategory.id}`, {
        method: "PUT",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: categoryName.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        await fetchCategories();
        setShowEditModal(false);
        setCategoryName("");
        setSelectedCategory(null);
      } else {
        setError(data.error || "Gagal mengubah kategori");
      }
    } catch (error) {
      console.error("Error updating category:", error);
      setError("Terjadi kesalahan saat mengubah kategori");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete category
  const handleDeleteCategory = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/${selectedCategory.id}`, {
        method: "DELETE",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (response.ok) {
        await fetchCategories();
        setShowDeleteModal(false);
        setSelectedCategory(null);
      } else {
        setError(data.error || "Gagal menghapus kategori");
      }
    } catch (error) {
      console.error("Error deleting category:", error);
      setError("Terjadi kesalahan saat menghapus kategori");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open edit modal
  const openEditModal = (category) => {
    setSelectedCategory(category);
    setCategoryName(category.name);
    setShowEditModal(true);
    setError("");
  };

  // Open delete modal
  const openDeleteModal = (category) => {
    setSelectedCategory(category);
    setShowDeleteModal(true);
    setError("");
  };

  // Close all modals
  const closeModals = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    setShowDeleteModal(false);
    setCategoryName("");
    setSelectedCategory(null);
    setError("");
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#437057] rounded-xl">
                <FaTag className="text-white text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                  Kelola Kategori
                </h1>
                <p className="text-gray-600 text-sm">
                  Tambah, ubah, atau hapus kategori transaksi
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-gradient-to-r from-[#437057] to-[#5a8f6f] text-white px-4 py-2 md:px-6 md:py-3 rounded-xl font-medium flex items-center gap-2 hover:shadow-lg transition-all transform hover:scale-105"
            >
              <FaPlus />
              <span className="hidden md:inline">Tambah</span>
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && !showAddModal && !showEditModal && !showDeleteModal && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-6">
            <p className="text-red-700 flex items-center gap-2">
              <span>⚠️</span> {error}
            </p>
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 border-4 border-[#437057] border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-600">Memuat kategori...</p>
            </div>
          </div>
        ) : categories.length === 0 ? (
          // Empty State
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="p-6 bg-gray-100 rounded-full">
                <FaTag className="text-gray-400 text-5xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Belum Ada Kategori
              </h3>
              <p className="text-gray-600 max-w-md">
                Tambahkan kategori pertama Anda untuk mulai mengorganisir
                transaksi
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-gradient-to-r from-[#437057] to-[#5a8f6f] text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:shadow-lg transition-all mt-4"
              >
                <FaPlus />
                Tambah Kategori
              </button>
            </div>
          </div>
        ) : (
          // Categories Grid
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#437057]/10 rounded-lg">
                      <FaTag className="text-[#437057] text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">
                        {category.name}
                      </h3>
                      <p className="text-xs text-gray-500">ID: {category.id}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => openEditModal(category)}
                    className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <FaEdit />
                    Edit
                  </button>
                  <button
                    onClick={() => openDeleteModal(category)}
                    className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <FaTrash />
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Category Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-scale-in">
            <div className="bg-gradient-to-r from-[#437057] to-[#5a8f6f] text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Tambah Kategori</h2>
                <button
                  onClick={closeModals}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
            </div>

            <form onSubmit={handleCreateCategory} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                  <p className="text-red-700 text-sm">⚠️ {error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Kategori
                </label>
                <input
                  type="text"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  placeholder="Contoh: Gaji, Makanan, Transport"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#437057] transition-colors"
                  autoFocus
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModals}
                  disabled={isSubmitting}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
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

      {/* Edit Category Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-scale-in">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Edit Kategori</h2>
                <button
                  onClick={closeModals}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
            </div>

            <form onSubmit={handleUpdateCategory} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                  <p className="text-red-700 text-sm">⚠️ {error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Kategori
                </label>
                <input
                  type="text"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  placeholder="Contoh: Gaji, Makanan, Transport"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors"
                  autoFocus
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModals}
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
                      <FaCheck />
                      Update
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
                <h2 className="text-2xl font-bold">Hapus Kategori</h2>
                <button
                  onClick={closeModals}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <FaTimes className="text-xl" />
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
                  <FaTrash className="text-red-600 text-3xl" />
                </div>
                <p className="text-gray-700 text-lg mb-2">
                  Apakah Anda yakin ingin menghapus kategori
                </p>
                <p className="text-xl font-bold text-gray-900">
                  "{selectedCategory?.name}"?
                </p>
                <p className="text-sm text-gray-500 mt-3">
                  Tindakan ini tidak dapat dibatalkan
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={closeModals}
                  disabled={isSubmitting}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  onClick={handleDeleteCategory}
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
                      <FaTrash />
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

export default CategoryPage;
