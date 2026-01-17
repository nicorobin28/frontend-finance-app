import React from "react";
import Navbar from "./Navbar";
import { LuArrowDownUp } from "react-icons/lu";
import { LuArrowDown } from "react-icons/lu";
import { LuArrowUp } from "react-icons/lu";

const RiwayatTransaksi = () => {
  return (
    <div>
      <Navbar />

      <section className="flex gap-[10px] pt-[25px] pl-[25px] pb-[25px]">
        <h1 className="text-[#437057] font-bold text-[25px]">
          Riwayat Transaksi
        </h1>
        <div className="flex items-center pl-[200px] gap-[30px] text-[#437057] ">
          <p className="bg-[#437057] text-white rounded-[10px] w-[150px] h-[40px] flex items-center justify-center cursor-pointer gap-[5px]">
            <span>
              <LuArrowDownUp />
            </span>{" "}
            Semua Riwayat
          </p>
          <p className="bg-[#437057]/20 w-[150px] h-[40px] flex items-center justify-center rounded-[10px] border-3 cursor-pointer gap-[10px]">
            <span>
              <LuArrowDown />
            </span>{" "}
            Pemasukan
          </p>
          <p className="bg-[#437057]/20 w-[150px] h-[40px] flex items-center justify-center rounded-[10px] border-3 cursor-pointer gap-[10px]">
            <span>
              <LuArrowUp />
            </span>{" "}
            Pemasukan
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-[10px] pt-[25px] pl-[25px] pb-[25px]">
        <p className="text-[#437057] font-bold text-[20px]">
          Transaksi Terbaru
        </p>
        <section className="bg-[#437057]/20 h-[70px] w-[940px] border-3 rounded-[10px] p-[10px] flex justify-between">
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

        <section className="bg-[#437057]/20 h-[70px] w-[940px] border-3 rounded-[10px] p-[10px] flex justify-between">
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
    </div>
  );
};

export default RiwayatTransaksi;
