// pages/ProfilePage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "react-use";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheck,
  FaSignOutAlt,
  FaEdit,
} from "react-icons/fa";
import {
  userDetail,
  userUpdateProfile,
  userUpdatePassword,
  userLogout,
} from "../lib/api/UserApi";

const ProfilePage = () => {
  const navigate = useNavigate();
  const [token, setToken, removeToken] = useLocalStorage("token", "");

  // User data
  const [userData, setUserData] = useState({
    name: "",
    email: "",
  });

  // Form states
  const [nameForm, setNameForm] = useState("");
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // UI states
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [isUpdatingName, setIsUpdatingName] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch user data
  const fetchUserData = async () => {
    setIsLoadingUser(true);
    try {
      const response = await userDetail(token);
      const data = await response.json();

      if (response.ok) {
        setUserData({
          name: data.data.name,
          email: data.data.email,
        });
        setNameForm(data.data.name);
      } else {
        setErrors({ general: data.error || "Gagal memuat data profil" });
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      setErrors({ general: "Terjadi kesalahan saat memuat data" });
    } finally {
      setIsLoadingUser(false);
    }
  };

  // Update name
  const handleUpdateName = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage("");

    if (!nameForm.trim()) {
      setErrors({ name: "Nama tidak boleh kosong" });
      return;
    }

    if (nameForm === userData.name) {
      setErrors({ name: "Nama tidak berubah" });
      return;
    }

    setIsUpdatingName(true);
    try {
      const response = await userUpdateProfile(token, {
        name: nameForm.trim(),
      });
      const data = await response.json();

      if (response.ok) {
        setUserData({ ...userData, name: nameForm.trim() });
        setSuccessMessage("Nama berhasil diperbarui!");
        setTimeout(() => setSuccessMessage(""), 3000);
      } else {
        setErrors({ name: data.error || "Gagal memperbarui nama" });
      }
    } catch (error) {
      console.error("Error updating name:", error);
      setErrors({ name: "Terjadi kesalahan saat memperbarui nama" });
    } finally {
      setIsUpdatingName(false);
    }
  };

  // Update password
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage("");

    // Validation
    if (!passwordForm.newPassword || !passwordForm.confirmPassword) {
      setErrors({ password: "Semua field password harus diisi" });
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setErrors({ password: "Password minimal 6 karakter" });
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setErrors({ password: "Password baru dan konfirmasi tidak cocok" });
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const response = await userUpdatePassword(token, {
        password: passwordForm.newPassword,
      });
      const data = await response.json();

      if (response.ok) {
        setPasswordForm({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        setSuccessMessage("Password berhasil diperbarui!");
        setTimeout(() => setSuccessMessage(""), 3000);
      } else {
        setErrors({ password: data.error || "Gagal memperbarui password" });
      }
    } catch (error) {
      console.error("Error updating password:", error);
      setErrors({ password: "Terjadi kesalahan saat memperbarui password" });
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await userLogout(token);
      removeToken();
      navigate("/");
    } catch (error) {
      console.error("Error logging out:", error);
      // Force logout anyway
      removeToken();
      navigate("/login");
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchUserData();
  }, []);

  if (isLoadingUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-[#437057] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[#437057] font-medium">Memuat profil...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-6">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-[#437057] to-[#5a8f6f] p-8 text-white text-center relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-4 left-4 w-20 h-20 border-2 border-white rounded-full"></div>
              <div className="absolute bottom-4 right-4 w-32 h-32 border-2 border-white rounded-full"></div>
            </div>
            <div className="relative">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-white shadow-xl">
                <FaUser className="text-5xl text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-2">{userData.name}</h1>
              <p className="text-white/90 flex items-center justify-center gap-2">
                <FaEnvelope className="text-sm" />
                {userData.email}
              </p>
            </div>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mx-6 mt-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-lg animate-fade-in">
              <p className="text-green-700 flex items-center gap-2">
                <FaCheck className="text-green-500" />
                {successMessage}
              </p>
            </div>
          )}

          {/* General Error */}
          {errors.general && (
            <div className="mx-6 mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
              <p className="text-red-700 flex items-center gap-2">
                <span>⚠️</span>
                {errors.general}
              </p>
            </div>
          )}

          {/* Update Name Form */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <FaEdit className="text-[#437057]" />
              <h2 className="text-xl font-bold text-gray-800">
                Ubah Nama Pengguna
              </h2>
            </div>
            <form onSubmit={handleUpdateName} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Pengguna
                </label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={nameForm}
                    onChange={(e) => setNameForm(e.target.value)}
                    placeholder="Masukkan nama baru"
                    className={`w-full pl-11 pr-4 py-3 border-2 ${
                      errors.name ? "border-red-500" : "border-gray-200"
                    } rounded-xl outline-none focus:border-[#437057] transition-colors bg-gray-50`}
                  />
                </div>
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <span>⚠️</span> {errors.name}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isUpdatingName}
                className="w-full bg-gradient-to-r from-[#437057] to-[#5a8f6f] text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isUpdatingName ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <FaCheck />
                    Simpan User
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Email Display (Read-only) */}
          <div className="p-6 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-2 mb-4">
              <FaEnvelope className="text-[#437057]" />
              <h2 className="text-xl font-bold text-gray-800">Email</h2>
            </div>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={userData.email}
                disabled
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl bg-white text-gray-500 cursor-not-allowed"
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              * Email tidak dapat diubah
            </p>
          </div>

          {/* Update Password Form */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <FaLock className="text-[#437057]" />
              <h2 className="text-xl font-bold text-gray-800">
                Ubah Kata Sandi
              </h2>
            </div>
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              {/* New Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kata Sandi Baru
                </label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        newPassword: e.target.value,
                      })
                    }
                    placeholder="••••••••••••••"
                    className={`w-full pl-11 pr-12 py-3 border-2 ${
                      errors.password ? "border-red-500" : "border-gray-200"
                    } rounded-xl outline-none focus:border-[#437057] transition-colors bg-gray-50`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#437057]"
                  >
                    {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Konfirmasi Kata Sandi
                </label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        confirmPassword: e.target.value,
                      })
                    }
                    placeholder="••••••••••••••"
                    className={`w-full pl-11 pr-12 py-3 border-2 ${
                      errors.password ? "border-red-500" : "border-gray-200"
                    } rounded-xl outline-none focus:border-[#437057] transition-colors bg-gray-50`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#437057]"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {errors.password && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                  <p className="text-red-700 text-sm flex items-center gap-2">
                    <span>⚠️</span> {errors.password}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isUpdatingPassword}
                className="w-full bg-gradient-to-r from-[#437057] to-[#5a8f6f] text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isUpdatingPassword ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <FaCheck />
                    Simpan Kata Sandi
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Logout Button */}
        <div className="bg-white rounded-3xl shadow-xl p-6">
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoggingOut ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Logging out...
              </>
            ) : (
              <>
                <FaSignOutAlt />
                Logout
              </>
            )}
          </button>
          <p className="text-center text-xs text-gray-500 mt-3">
            Keluar dari akun Anda dengan aman
          </p>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>💡 Tips: Gunakan password yang kuat minimal 6 karakter</p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;
