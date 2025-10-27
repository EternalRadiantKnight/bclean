import React, {useEffect, useState} from "react";
import truck from "../assets/truck.png";
import guidance from "../assets/guidance.png";
import request from "../assets/guidance.png";
import "./DashboardCompany.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import axios from "../axios-client";
import badgeUnranked from "../assets/user.png";
import badgeSilver from "../assets/silver.png";
import badgeGold from "../assets/gold.png";
import badgePlatinum from "../assets/platinum.png";

const Dashboard = () => {
    const [totalWaste, setTotalWaste] = useState(0);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const token = localStorage.getItem("token");

                const res = await axios.get("http://localhost:8000/api/company-profile", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setTotalWaste(res.data.waste);
            } catch (err) {
                console.error("Failed to fetch user data", err.response || err);
            }
        };

        fetchUserData();
    }, []);

    const handleWhatsAppClick = () => {
        const phoneNumber = "6281384322335";
        const message = "Halo, saya ingin melakukan permintaan pengambilan limbah.";
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
    };

    // ini functionnya vitttt
    const getUserLevel = (waste) => {
        if (waste < 10) return "Unranked";
        if (waste >= 10 && waste < 20) return "Silver";
        if (waste >= 20 && waste < 40) return "Gold";
        if (waste >= 40) return "Platinum";
    };
    // ini functionnya vitttt
    const badgeMap = {
        Unranked: badgeUnranked,
        Silver: badgeSilver,
        Gold: badgeGold,
        Platinum: badgePlatinum,
    };
    const level = getUserLevel(totalWaste);
    const badgeIcon = badgeMap[level];

    return (
        <>
            <div className="page-container">
                <Header />
                <div className="dashboard-container">
                    <div className="user-level">
                        <img src={badgeIcon} alt={`${level} Badge`} className="badge-icon" />
                        <span>Level: {level}</span>
                    </div>
                    <h1 className="dashboard-title">Dashboard</h1>
                    <p className="total-waste">Total Waste Delivered</p>

                    <input
                        type="text"
                        value={`${totalWaste} Kg`}
                        className="input-box"
                    />

                    <img src={truck} alt="Truck" className="truck-image" />

                    <div className="button-container">
                        {/* <div className="card-button">
                            <Link to="/guidance">
                            <img
                                src={guidance}
                                alt="Guidance"
                                className="card-icon"
                            />
                            <p>Guidance</p>
                            </Link>
                        </div> */}
                        <div className="card-button" onClick={handleWhatsAppClick}>
                            <img
                                src={request}
                                alt="Request"
                                className="card-icon"
                                style={{ cursor: "pointer" }}
                            />
                            <p>Request</p>
                            </div>
                    </div>
                </div>
                <Footer />
            </div>
        </>
    );
};

export default Dashboard;