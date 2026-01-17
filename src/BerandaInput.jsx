import React, { useState } from "react";
import Navbar from "./Navbar";
import { FaCircleUser } from "react-icons/fa6";
import { BsArrowDownSquareFill } from "react-icons/bs";
import { FaPlus } from "react-icons/fa6";
import { FaWallet } from "react-icons/fa";
import { FaCar } from "react-icons/fa";

const HomePage = () => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupIncome, setpopupIncome] = useState(false);
  const [popupOutcome, setpopupOutcome] = useState(false);

  return (
    <div className="bg-gradient-to-b from-[#FFFFFF] to-[#F2FBD7]">
      <Navbar />

      <section className="flex gap-[10px] pt-[25px] pl-[25px] items-center">
        <FaCircleUser className="text-[60px] text-[#437057] " />
        <div>
          <p className="text-[15px]">Selamat datang</p>
          <h1 className="text-[#437057] font-bold text-[25px]">Dandi Fahmi</h1>
        </div>
      </section>

      <section className="flex gap-[30px] pt-[25px] pl-[25px] ">
        <section className="bg-[#437057]/20 h-[170px] w-[400px] border-3 rounded-[20px] p-[10px] flex flex-col justify-between gap-[10px] ">
          <p className="text-left font-medium text-[#437057]">Saldo Tunai</p>
          <p className="text-center font-bold text-[#437057] text-[25px]">
            Rp. 0
          </p>
          <div className=" flex justify-between ">
            <div>
              <div className="flex gap-[10px] items-center">
                <BsArrowDownSquareFill className="text-[#437057] rounded-[5px] text-[20px]" />
                <p className="text-[#437057]">Pemasukan</p>
              </div>
              <p>Rp. 0</p>
            </div>
            <div className="border-l-2 pl-[70px]">
              <div className="flex gap-[10px] items-center">
                <BsArrowDownSquareFill className="text-[#CF3737] rounded-[5px] text-[20px] rotate-180" />
                <p className="text-[#CF3737]">Pengeluaran</p>
              </div>
              <p>Rp. 0</p>
            </div>
          </div>
        </section>
        <section className="bg-[#437057]/20 h-[170px] w-[400px] border-3 rounded-[20px] p-[10px] flex flex-col justify-between gap-[10px] ">
          <p className="text-left font-medium text-[#437057]">
            Pengeluaran Bulan ini
          </p>
          <p className="text-center font-bold text-[#437057] text-[25px]">
            Rp. 0
          </p>
          <div className=" flex flex-col">
            <div className="bg-[#437057]/50 w-[375px] h-[10px] rounded-[5px]"></div>
            <div className="flex justify-between">
              <p>Rp.0</p>
              <p>Rp.0</p>
            </div>
          </div>
        </section>

        <section className="bg-[#437057]/20 h-[170px] w-[400px] border-3 rounded-[20px] p-[10px] flex  justify-between gap-[10px] ">
          <div className="flex items-center pl-[60px]">
            <p>ICON</p>
          </div>
          <div className="pr-[60px] ">
            <p className="text-[#437057] font-bold">
              Pemasukan <br />
              75%
            </p>
            <p className="text-[#CF3737] font-bold">
              Pengeluaran <br /> 25%
            </p>
            <p className="font-medium">
              Status Keuangan <br /> Baik
            </p>
          </div>
        </section>
      </section>

      <section className="flex flex-col gap-[10px] pt-[25px] pl-[25px] pb-[25px] min-h-[47vh]">
        <p className="text-[#437057] font-bold text-[20px]">
          Transaksi Terbaru
        </p>
        <section className="bg-[#437057]/20 h-[70px] w-[350px] border-3 rounded-[20px] p-[10px] flex justify-between">
          <div className="flex gap-[10px] items-center">
            icon
            <div>
              <p className="font-medium">Gaji</p>
              <p>Tanggal</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <p className="bg-[#437057] h-[25px] w-[90px] text-[12px] text-white rounded-[5px] flex justify-center items-center">
              Masuk
            </p>
            <p>+ Rp. 0</p>
          </div>
        </section>

        <section className="bg-[#437057]/20 h-[70px] w-[350px] border-3 rounded-[20px] p-[10px] flex justify-between">
          <div className="flex gap-[10px] items-center">
            icon
            <div>
              <p className="font-medium">Gaji</p>
              <p>Tanggal</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <p className="bg-[#CF3737] h-[25px] w-[90px] text-[12px] text-white rounded-[5px] flex justify-center items-center">
              Keluar
            </p>
            <p>- Rp. 0</p>
          </div>
        </section>
      </section>

      <button
        onClick={() => setPopupOpen(!popupOpen)}
        type="button"
        className="h-10 w-10 bg-[#437057] rounded-[10px] flex justify-center items-center fixed bottom-4 right-4 cursor-pointer shadow-lg absolute z-10"
      >
        <FaPlus
          className={`text-white transition-all ${popupOpen && "rotate-45"}`}
        />
      </button>

      <div
        className={`absolute top-[-1px] transition-all ease-in-out ${
          popupOpen ? "w-full h-full" : ""
        }`}
        style={{
          backgroundColor: popupOpen ? "rgba(0, 0, 0, 0.5)" : "transparent",
        }}
      >
        <div
          className={`w-[250px] h-[130px] bg-white relative top-112 left-272 z+2 rounded-[20px] flex flex-col justify-center items-center gap-2 ${
            popupOpen ? "block" : "hidden"
          }`}
        >
          <button
            onClick={() => setpopupIncome(!popupIncome)}
            className="bg-[#437057] text-white w-[230px] h-[50px] cursor-pointer rounded-[10px]"
          >
            Input Pemasukan
          </button>
          <button
            onClick={() => setpopupOutcome(!popupOutcome)}
            className="bg-[#CF3737] text-white w-[230px] h-[50px] cursor-pointer rounded-[10px]"
          >
            Input Pengeluaran
          </button>
        </div>
      </div>

      <div
        className={`bg-white h-[350px] w-[400px] rounded-[10px] flex flex-col justify-center items-center fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pb-5 ${
          popupIncome ? "block" : "hidden"
        }`}
      >
        <p className="font-bold text-xl ">Input Pemasukan</p>
        <form
          action=""
          method="get"
          className=" flex flex-col  gap-[10px] pt-[10px]"
        >
          <input
            type="text"
            className="border-b-1 w-[300px]"
            placeholder="Judul Transaksi"
          />
          <input
            type="text"
            className="border-b-1 w-[300px]"
            placeholder="Jumlah"
          />
          <input
            type="text"
            className="border-b-1 w-[300px]"
            placeholder="Tanggal"
          />
        </form>
        <div className="pr-[250px] flex flex-col justify-center pl-65">
          <p className="pt-3 font-medium">Kategori</p>
          <div className="flex justify-center gap-2 items-center pt-3">
            <button className="bg-[#437057] h-15 w-15 cursor-pointer rounded-[5px] ">
              <span className="flex pl-5">
                <FaWallet className=" " />
              </span>{" "}
              Gaji
            </button>
            <button className="bg-[#437057] h-15 w-15 cursor-pointer rounded-[5px]  ">
              <span className="flex pl-5 ">
                <FaCar />
              </span>{" "}
              Gaji
            </button>
            <button className="bg-[#437057] h-15 w-15 cursor-pointer rounded-[5px]  ">
              <span className="flex pl-5">
                <FaWallet className=" " />
              </span>{" "}
              Trans
            </button>
            <button className="bg-[#437057] h-15 w-15 cursor-pointer rounded-[5px]  ">
              <span className="flex pl-5">
                <FaWallet className=" " />
              </span>{" "}
              Gaji
            </button>
            <button className="bg-[#437057] h-15 w-15 cursor-pointer rounded-[5px]  ">
              <span className="flex pl-5">
                <FaWallet className=" " />
              </span>{" "}
              Gaji
            </button>
          </div>
          <div className="flex gap-10 pt-10 pl-1">
            <button className="cursor-pointer bg-[#CF3737] h-10 w-40 rounded-[5px] text-white">
              Batal
            </button>
            <button className="cursor-pointer bg-[#437057] h-10 w-40 rounded-[5px] text-white">
              Simpan
            </button>
          </div>
        </div>
      </div>

      <div
        className={`bg-white h-[350px] w-[400px] rounded-[10px] flex flex-col justify-center items-center fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pb-5 ${
          popupOutcome ? "block" : "hidden"
        }`}
      >
        <p className="font-bold text-xl ">Input Pengeluaran</p>
        <form
          action=""
          method="get"
          className=" flex flex-col  gap-[10px] pt-[10px]"
        >
          <input
            type="text"
            className="border-b-1 w-[300px]"
            placeholder="Judul Transaksi"
          />
          <input
            type="text"
            className="border-b-1 w-[300px]"
            placeholder="Jumlah"
          />
          <input
            type="text"
            className="border-b-1 w-[300px]"
            placeholder="Tanggal"
          />
        </form>
        <div className="pr-[250px] flex flex-col justify-center pl-65 ">
          <p className="pt-3 font-medium">Kategori</p>
          <div className="flex justify-center gap-2 items-center pt-3">
            <button className="bg-[#437057] h-15 w-15 cursor-pointer rounded-[5px] ">
              <span className="flex pl-5">
                <FaWallet className=" " />
              </span>{" "}
              Gaji
            </button>
            <button className="bg-[#437057]  h-15 w-15 cursor-pointer rounded-[5px]  ">
              <span className="flex pl-5 ">
                <FaCar />
              </span>{" "}
              Gaji
            </button>
            <button className="bg-[#437057]  h-15 w-15 cursor-pointer rounded-[5px]  ">
              <span className="flex pl-5">
                <FaWallet className=" " />
              </span>{" "}
              Trans
            </button>
            <button className="bg-[#437057]  h-15 w-15 cursor-pointer rounded-[5px]  ">
              <span className="flex pl-5">
                <FaWallet className=" " />
              </span>{" "}
              Gaji
            </button>
            <button className="bg-[#437057]  h-15 w-15 cursor-pointer rounded-[5px]  ">
              <span className="flex pl-5">
                <FaWallet className=" " />
              </span>{" "}
              Gaji
            </button>
          </div>
          <div className="flex gap-10 pt-10 pl-1">
            <button className="cursor-pointer bg-[#CF3737] h-10 w-40 rounded-[5px] text-white">
              Batal
            </button>
            <button className="cursor-pointer bg-[#437057] h-10 w-40 rounded-[5px] text-white">
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
