// components/SummaryCard.jsx
import React from "react";

const SummaryCard = ({ title, children }) => {
  return (
    <div className="bg-[#437057]/20 p-4 rounded-2xl shadow-sm w-full md:w-[400px] flex flex-col justify-between gap-4">
      <p className="text-[#437057] font-medium">{title}</p>
      {children}
    </div>
  );
};

export default SummaryCard;
