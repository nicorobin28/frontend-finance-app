import React from "react";
import logo from "../assets/logo.png";
import background from "../assets/background33.png";
import AuthForm from "../components/AuthForm";
import { useNavigate } from "react-router";
import { userRegister } from "../lib/api/UserApi";
import { showSuccess } from "../lib/alert";

const RegisterPage = () => {
  const navigate = useNavigate();

  const handleRegister = async (data) => {
    try {
      const response = await userRegister(data);
      const responseBody = await response.json();
      if (response.ok) {
        await showSuccess("Registration successfull");
        navigate("/");
      } else {
        throw new Error(responseBody.errors || "Registration Failed");
      }

      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <main className="flex flex-col md:flex-row min-h-screen w-full">
      {/* LEFT SIDE (desktop only) */}
      <section
        className="hidden md:flex flex-col justify-center gap-8 px-6 md:px-16 py-10 text-white bg-cover bg-center md:w-2/3"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="flex items-center gap-4">
          <img
            src={logo}
            alt="Logo"
            className="w-20 h-20 object-contain bg-[#437057] rounded-xl p-2"
          />
          <div>
            <h1 className="text-[#FFB823] font-bold text-5xl">Money</h1>
            <h1 className="font-bold text-5xl">Management</h1>
          </div>
        </div>

        <p className="max-w-xl text-base leading-relaxed">
          Bangun kebiasaan finansial yang sehat sejak sekarang. Dengan
          perencanaan yang tepat, kamu bisa mengatur pengeluaran, menabung, dan
          mencapai tujuan keuanganmu.
        </p>
      </section>

      {/* RIGHT SIDE */}
      <section className="flex flex-col justify-center items-center w-full md:w-1/3 bg-gradient-to-b from-white to-[#F2FBD7] p-8 min-h-screen md:min-h-0">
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

        <h1 className="text-2xl md:text-3xl font-semibold mb-2">Register</h1>
        <div className="flex gap-1 mb-6 text-sm">
          <p>Sudah memiliki akun?</p>
          <button
            className="text-[#FFB823] font-medium hover:underline"
            onClick={() => navigate("/")}
          >
            Login
          </button>
        </div>

        <AuthForm type="register" onSubmit={handleRegister} />
      </section>
    </main>
  );
};

export default RegisterPage;
