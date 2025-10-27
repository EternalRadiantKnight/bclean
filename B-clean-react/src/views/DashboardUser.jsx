import React, {useEffect, useState} from "react";
import truck from "../assets/truck.png";
import money from "../assets/money.png";
import guidance from "../assets/guidance.png";
import dropoff from "../assets/dropoff.png";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./DashboardUser.css";
import { Link } from "react-router-dom";
import axios from "../axios-client";
import badgeUnranked from "../assets/user.png";
import badgeSilver from "../assets/silver.png";
import badgeGold from "../assets/gold.png";
import badgePlatinum from "../assets/platinum.png";


const DashboardUser = () => {
    const [userData, setUserData] = useState({
        money: 0,
        waste: 0
    });

    useEffect(() => {
    const fetchUserData = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.get("http://localhost:8000/api/user-profile", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setUserData({
                money: res.data.money,
                waste: res.data.waste
            });
        } catch (err) {
            console.error("Failed to fetch user data", err.response || err);
        }
    };

    fetchUserData();
    }, []);
    
    const handleWhatsAppClick = () => {
        const phoneNumber = "6281384322335";
        const message = "Halo, saya ingin melakukan drop off limbah.";
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${6281384322335}?text=${encodedMessage}`, "_blank");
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
    const level = getUserLevel(userData.waste);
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
                    <div className="dashboard-header">
                        <h1 className="dashboard-title">Dashboard</h1>
                    </div>
                    <div className="metric-container">
                        <div className="metric-box">
                            <p className="metric-label">
                                Total Money Collected
                            </p>
                            <input
                                type="text"
                                value={`Rp ${userData.money}`}
                                className="input-box"
                                readOnly
                            />
                            <img
                                src={money}
                                alt="Money"
                                className="metric-image"
                            />
                        </div>

                        <div className="metric-box">
                            <p className="metric-label">
                                Total Waste Delivered
                            </p>
                            <input
                                type="text"
                                value={`${userData.waste} Kg`}
                                className="input-box"
                                readOnly
                            />
                            <img
                                src={truck}
                                alt="Truck"
                                className="metric-image"
                            />
                        </div>
                    </div>

                    <div className="button-container single-button">
                        <div className="card-button" onClick={handleWhatsAppClick}>
                            <img
                                src={dropoff}
                                alt="Drop-off"
                                className="card-icon"
                                style={{ cursor: "pointer" }}
                            />
                            <p>Drop-Off</p>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
};

export default DashboardUser;
