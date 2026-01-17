// const API_BASE = "http://localhost:3000";

// export const getExpenseThisMonth = async (token) => {
//   return await fetch(`${API_BASE}/api/financial-status`, {
//     method: "GET",
//     headers: {
//       Accept: "Application/json",
//       Authorization: token,
//     },
//   });
// };

// export const getAllIncome = async (token) => {
//   const response = await fetch(`${API_BASE}/api/transactions?type=INCOME`, {
//     method: "GET",
//     headers: {
//       Accept: "Application/json",
//       Authorization: token,
//     },
//   });
//   const responseBody = await response.json();
//   const data = responseBody.data;
//   let income = 0;

//   for (let i = 0; i < data.length; i++) {
//     income += data[i].amount;
//   }

//   return income;
// };

// export const getAllExpense = async (token) => {
//   const response = await fetch(
//     `${API_BASE_URL}/api/transactions?type=EXPENSE`,
//     {
//       method: "GET",
//       headers: {
//         Accept: "Application/json",
//         Authorization: token,
//       },
//     }
//   );
//   const responseBody = await response.json();
//   const data = responseBody.data;
//   let expense = 0;

//   for (let i = 0; i < data.length; i++) {
//     expense += data[i].amount;
//   }

//   return expense;
// };

// lib/api/TransactionApi.js

const API_BASE_URL = "http://localhost:3000/api";

/**
 * Create new transaction
 * @param {string} token - Authorization token
 * @param {number|string} categoryId - Category ID
 * @param {Object} transactionData - Transaction data { type: "INCOME"|"EXPENSE", amount: number, note: string }
 * @returns {Promise<Object>} Created transaction object
 */
export const createTransaction = async (token, categoryId, transactionData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/transaction/${categoryId}`, {
      method: "POST",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transactionData),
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
        error: data.error || "Gagal membuat transaksi",
      };
    }
  } catch (error) {
    console.error("Error creating transaction:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat membuat transaksi",
    };
  }
};

/**
 * Get all transactions
 * @param {string} token - Authorization token
 * @returns {Promise<Array>} Array of transactions
 */
export const getAllTransactions = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/transactions`, {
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
        error: data.error || "Gagal memuat transaksi",
      };
    }
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat memuat transaksi",
    };
  }
};

/**
 * Get specific transaction
 * @param {string} token - Authorization token
 * @param {number|string} categoryId - Category ID
 * @param {number|string} transactionId - Transaction ID
 * @returns {Promise<Object>} Transaction object
 */
export const getTransactionById = async (token, categoryId, transactionId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/transaction/${categoryId}/${transactionId}`,
      {
        method: "GET",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        data: data.data,
      };
    } else {
      return {
        success: false,
        error: data.error || "Gagal memuat transaksi",
      };
    }
  } catch (error) {
    console.error("Error fetching transaction:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat memuat transaksi",
    };
  }
};

/**
 * Update specific transaction
 * @param {string} token - Authorization token
 * @param {number|string} categoryId - Category ID
 * @param {number|string} transactionId - Transaction ID
 * @param {Object} transactionData - Updated transaction data { type: "INCOME"|"EXPENSE", amount: number, note: string }
 * @returns {Promise<Object>} Updated transaction object
 */
export const updateTransaction = async (
  token,
  categoryId,
  transactionId,
  transactionData
) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/transaction/${categoryId}/${transactionId}`,
      {
        method: "PUT",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(transactionData),
      }
    );

    const data = await response.json();

    console.log(transactionData);

    if (response.ok) {
      return {
        success: true,
        data: data.data,
      };
    } else {
      return {
        success: false,
        error: data.error || "Gagal mengubah transaksi",
      };
    }
  } catch (error) {
    console.error("Error updating transaction:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat mengubah transaksi",
    };
  }
};

/**
 * Delete specific transaction
 * @param {string} token - Authorization token
 * @param {number|string} categoryId - Category ID
 * @param {number|string} transactionId - Transaction ID
 * @returns {Promise<Object>} Delete result
 */
export const deleteTransaction = async (token, categoryId, transactionId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/transaction/${categoryId}/${transactionId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: data.message || "Transaksi berhasil dihapus",
      };
    } else {
      return {
        success: false,
        error: data.error || "Gagal menghapus transaksi",
      };
    }
  } catch (error) {
    console.error("Error deleting transaction:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat menghapus transaksi",
    };
  }
};

/**
 * Get all income transactions
 * @param {string} token - Authorization token
 * @returns {Promise<number>} Total income amount
 */
export const getAllIncome = async (token) => {
  try {
    const result = await getAllTransactions(token);

    if (result.success) {
      const incomeTransactions = result.data.filter((t) => t.type === "INCOME");
      const totalIncome = incomeTransactions.reduce(
        (sum, t) => sum + (t.amount || 0),
        0
      );
      return totalIncome;
    }

    return 0;
  } catch (error) {
    console.error("Error calculating income:", error);
    return 0;
  }
};

/**
 * Get all expense transactions
 * @param {string} token - Authorization token
 * @returns {Promise<number>} Total expense amount
 */
export const getAllExpense = async (token) => {
  try {
    const result = await getAllTransactions(token);

    if (result.success) {
      const expenseTransactions = result.data.filter(
        (t) => t.type === "EXPENSE"
      );
      const totalExpense = expenseTransactions.reduce(
        (sum, t) => sum + (t.amount || 0),
        0
      );
      return totalExpense;
    }

    return 0;
  } catch (error) {
    console.error("Error calculating expense:", error);
    return 0;
  }
};

/**
 * Get expense for current month
 * @param {string} token - Authorization token
 * @returns {Promise<Object>} Monthly finance data { income, expense }
 */
export const getExpenseThisMonth = async (token) => {
  try {
    const result = await getAllTransactions(token);

    if (result.success) {
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      const thisMonthTransactions = result.data.filter((t) => {
        const transDate = new Date(t.createdAt || t.date);
        return (
          transDate.getMonth() === currentMonth &&
          transDate.getFullYear() === currentYear
        );
      });

      const income = thisMonthTransactions
        .filter((t) => t.type === "INCOME")
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      const expense = thisMonthTransactions
        .filter((t) => t.type === "EXPENSE")
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      return {
        income,
        expense,
      };
    }

    return { income: 0, expense: 0 };
  } catch (error) {
    console.error("Error calculating monthly finance:", error);
    return { income: 0, expense: 0 };
  }
};

export const getFinancialStatus = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/financial-status`, {
      method: "GET",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    console.log(data);
    if (response.ok) {
      return {
        success: true,
        data: data.data,
      };
    } else {
      return {
        success: false,
        error: data.errors || "Gagal memuat status keuangan",
      };
    }
  } catch (error) {
    console.error("Error fetching financial status:", error);
    return {
      success: false,
      error: "Terjadi kesalahan saat memuat status keuangan",
    };
  }
};
