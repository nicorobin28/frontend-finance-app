import React from "react";
import Navbar from "./Navbar";
import { FaCircleUser } from "react-icons/fa6";
import { BsArrowDownSquareFill } from "react-icons/bs";
import { FaPlus } from "react-icons/fa6";

const HomePageOld = () => {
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
      </section>

      <section className="flex flex-col gap-[10px] pt-[25px] pl-[25px] pb-[25px]">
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
        type="button"
        className="h-[40px] w-[40px] bg-[#437057] rounded-[10px] flex justify-center items-center sticky bottom-1 ml-[1160px] cursor-pointer"
      >
        <FaPlus className="text-white" />
      </button>
    </div>
  );
};

export default HomePageOld;
