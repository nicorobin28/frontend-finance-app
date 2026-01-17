import React from "react";
import logo from "../assets/logo.png";
import background from "../assets/background33.png";
import AuthForm from "../components/AuthForm";
import { useNavigate } from "react-router";
import { userLogin } from "../lib/api/UserApi";
import { useLocalStorage } from "react-use";
import { toast } from "react-toastify";
import { showSuccess } from "../lib/alert";

const LoginPage = () => {
  const [_, setToken] = useLocalStorage("token", "");

  const navigate = useNavigate();

  const handleLogin = async (data) => {
    await toast.promise(
      (async () => {
        const response = await userLogin(data);
        const responseBody = await response.json();
        console.log(responseBody);

        if (response.status === 200) {
          const token = responseBody.data.token;
          setToken(token);
          navigate("/dashboard/home");
        } else {
          throw new Error(responseBody.errors || "Failed to login");
        }
      })(),
      {
        pending: "Logging in...",
        success: "Login successful 👌",
        error: {
          render({ data }) {
            return data.message || "Login failed";
          },
        },
      }
    );
  };

  return (
    <main className="flex flex-col md:flex-row min-h-screen w-full">
      {/* LEFT SIDE (desktop only) */}
      <section
        className="hidden md:flex flex-col justify-center gap-8 px-6 md:px-16 py-10 text-white bg-cover bg-center md:w-2/3"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="flex items-center gap-4">
          <img src={logo} alt="Logo" className="w-20 h-20 object-contain" />
          <div>
            <h1 className="text-[#FFB823] font-bold text-5xl">Money</h1>
            <h1 className="font-bold text-5xl">Management</h1>
          </div>
        </div>

        <p className="max-w-xl text-base leading-relaxed">
          Mulailah dari langkah kecil seperti menyisihkan sebagian penghasilan
          untuk tabungan, mengatur anggaran bulanan, dan menyiapkan dana
          darurat. Kebiasaan ini akan membuatmu lebih siap menghadapi masa
          depan.
        </p>
      </section>

      {/* RIGHT SIDE */}
      <section className="flex flex-col justify-center items-center w-full md:w-1/3 bg-gradient-to-b from-white to-[#F2FBD7] p-8 min-h-screen md:min-h-0">
        {/* Logo (mobile only) */}
        <div className="flex items-center gap-3 mb-8 md:hidden">
          <img
            src={logo}
            alt="Logo"
            className="w-14 h-14 object-contain bg-[#437057] rounded-xl p-2"
          />
          <div>
            <h1 className="text-[#FFB823] font-bold text-3xl leading-tight">
              Money
            </h1>
            <h1 className="font-bold text-3xl leading-tight">Management</h1>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-semibold mb-2">Login</h1>
        <div className="flex gap-1 mb-6 text-sm">
          <p>Belum memiliki akun?</p>
          <button
            className="text-[#FFB823] font-medium hover:underline"
            onClick={() => navigate("/register")}
          >
            Buat akun
          </button>
        </div>

        <AuthForm type="login" onSubmit={handleLogin} />
      </section>
    </main>
  );
};

export default LoginPage;
