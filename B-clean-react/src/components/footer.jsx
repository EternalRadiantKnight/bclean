import React from "react";
import "./HeaderFooter.css";
import Logo from "../assets/Logo B-Clean.png";
import RecycleIcon from "../assets/recycle.svg";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-section left">
                <img src={Logo} alt="B-Clean Logo" className="footer-logo" />
                <p className="footer-address">
                    Jl. Raya Kb. Jeruk No.27, RT.1/RW.5,
                    <br />
                    Kemanggisan, Kec. Palmerah,
                    <br />
                    Kota Jakarta Barat,
                    <br />
                    Daerah Khusus Ibukota Jakarta 11530
                </p>
            </div>

            <div className="footer-section footer-center">
                <img
                    src={RecycleIcon}
                    alt="Recycle Icon"
                    className="footer-recycle"
                />
            </div>

            <div className="footer-section footer-right">
                <p className="footer-contact-title">Contact us</p>
                <p className="footer-contact-info">
                    b-clean@gmail.com
                    <br />
                    082123921688
                </p>
            </div>
        </footer>
    );
}
