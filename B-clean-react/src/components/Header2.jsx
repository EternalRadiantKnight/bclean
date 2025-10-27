import React from "react";
import "./HeaderFooter.css";
import Logo from "../assets/Logo B-Clean.png";

export default function Header2() {
  return (
    <header className="header">
      <div className="header-section left">
        <img src={Logo} alt="B-Clean Logo" className="logo" />
      </div>

      <div className="header-section right" />
    </header>
  );
}