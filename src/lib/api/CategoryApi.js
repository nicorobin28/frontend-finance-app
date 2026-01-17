// lib/api/CategoryApi.js

const API_BASE_URL = "http://localhost:3000/api/category";

/**
 * Get all categories
 * @param {string} token - Authorization token
 * @returns {Promise<Array>} Array of categories
 */
export const getAllCategories = async (token) => {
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
      return {
        success: true,
        data: data.data || [],
      };
    } else {
      return {
        success: false,
        error: data.error || "Gagal memuat kategori",
      };
    }
  } catch (error) {
    console.error("Error fetching categories:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat memuat kategori",
    };
  }
};

/**
 * Get single category by ID
 * @param {string} token - Authorization token
 * @param {number|string} categoryId - Category ID
 * @returns {Promise<Object>} Category object
 */
export const getCategoryById = async (token, categoryId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${categoryId}`, {
      method: "GET",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        data: data.data,
      };
    } else {
      return {
        success: false,
        error: data.error || "Gagal memuat kategori",
      };
    }
  } catch (error) {
    console.error("Error fetching category:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat memuat kategori",
    };
  }
};

/**
 * Create new category
 * @param {string} token - Authorization token
 * @param {string} name - Category name
 * @returns {Promise<Object>} Created category object
 */
export const createCategory = async (token, name) => {
  try {
    const response = await fetch(API_BASE_URL, {
      method: "POST",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        data: data.data,
      };
    } else {
      return {
        success: false,
        error: data.error || "Gagal menambahkan kategori",
      };
    }
  } catch (error) {
    console.error("Error creating category:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat menambahkan kategori",
    };
  }
};

/**
 * Update category
 * @param {string} token - Authorization token
 * @param {number|string} categoryId - Category ID
 * @param {string} name - New category name
 * @returns {Promise<Object>} Updated category object
 */
export const updateCategory = async (token, categoryId, name) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${categoryId}`, {
      method: "PUT",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        data: data.data,
      };
    } else {
      return {
        success: false,
        error: data.error || "Gagal mengubah kategori",
      };
    }
  } catch (error) {
    console.error("Error updating category:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat mengubah kategori",
    };
  }
};

/**
 * Delete category
 * @param {string} token - Authorization token
 * @param {number|string} categoryId - Category ID
 * @returns {Promise<Object>} Delete result
 */
export const deleteCategory = async (token, categoryId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${categoryId}`, {
      method: "DELETE",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: data.message || "Kategori berhasil dihapus",
      };
    } else {
      return {
        success: false,
        error: data.error || "Gagal menghapus kategori",
      };
    }
  } catch (error) {
    console.error("Error deleting category:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat menghapus kategori",
    };
  }
};
