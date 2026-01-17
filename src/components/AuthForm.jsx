import React, { useState } from "react";
import { showError } from "../lib/alert";

const AuthForm = ({ type = "login", onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confPassword } = formData;

    const dataToSend =
      type === "login" ? { email, password } : { name, email, password };

    if (confPassword) {
      if (password !== confPassword) {
        showError("Password do not match");
        return;
      }
    }

    onSubmit(dataToSend);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-full max-w-xs"
    >
      {type === "register" && (
        <input
          type="text"
          name="name"
          placeholder="Nama Lengkap"
          value={formData.name}
          onChange={handleChange}
          className="border-b border-gray-400 focus:border-[#437057] outline-none px-2 py-1 text-sm"
        />
      )}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="border-b border-gray-400 focus:border-[#437057] outline-none px-2 py-1 text-sm"
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className="border-b border-gray-400 focus:border-[#437057] outline-none px-2 py-1 text-sm"
      />
      {type === "register" && (
        <input
          type="password"
          name="confPassword"
          placeholder="Password Confirmation"
          value={formData.confPassword}
          onChange={handleChange}
          className="border-b border-gray-400 focus:border-[#437057] outline-none px-2 py-1 text-sm"
        />
      )}
      <button
        type="submit"
        className="bg-[#437057] text-white rounded-lg py-2 mt-4 hover:bg-[#365c46] transition"
      >
        {type === "login" ? "Login" : "Register"}
      </button>
    </form>
  );
};

export default AuthForm;
