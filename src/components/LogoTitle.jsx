import React from "react";
import logo from "../assets/logo.png";

const LogoTitle = ({ size = "md" }) => {
  const sizes = {
    sm: "w-14 h-14 text-3xl",
    md: "w-20 h-20 text-5xl",
  };

  return (
    <div className="flex items-center gap-3">
      <img
        src={logo}
        alt="Logo"
        className={`${sizes[size].split(" ")[0]} ${
          sizes[size].split(" ")[1]
        } object-contain`}
      />
      <div>
        <h1
          className={`text-[#FFB823] font-bold ${
            sizes[size].split(" ")[2]
          } leading-tight`}
        >
          Money
        </h1>
        <h1 className={`font-bold ${sizes[size].split(" ")[2]} leading-tight`}>
          Management
        </h1>
      </div>
    </div>
  );
};

export default LogoTitle;
