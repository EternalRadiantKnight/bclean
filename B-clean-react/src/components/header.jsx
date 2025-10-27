import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./HeaderFooter.css";
import Logo from "../assets/Logo B-Clean.png";
import user from "../assets/user.png"; // Ganti dengan path gambar user yang sesuai

export default function Header() {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Tutup dropdown saat klik di luar
    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="header">
            <div className="header-section left">
                <img src={Logo} alt="B-Clean Logo" className="logo" />
            </div>

            <nav className="header-section center nav-buttons">
                {localStorage.getItem("userType") != "admin" && (
                    <Link to="/dashboard">
                        <button>Dashboard</button>
                    </Link>
                )}
                <Link to="/marketplace">
                    <button>Marketplace</button>
                </Link>
                <Link to="/guidance">
                    <button>Guidance</button>
                </Link>
                <Link to="/content">
                    <button>Contents</button>
                </Link>
            </nav>

            <div className="header-section right" ref={dropdownRef}>
                <div
                    
                >
                    <Link to="/profile">
                    <img
                        src={user}
                        alt="User Profile"
                        className="user-icon"
                        loading="lazy"
                    />
                    </Link>
                </div>
            </div>
        </header>
    );
}