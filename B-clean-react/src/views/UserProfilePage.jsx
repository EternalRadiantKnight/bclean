import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useStateContext } from "../contexts/ContextProvider";
import "./ProfilePage.css";
import axios from "../axios-client";
import { redirect, useNavigate } from "react-router-dom";

export default function UserProfilePage() {

    const currUser = JSON.parse(localStorage.getItem("user"));
    const [ isLoading, setIsLoading] = useState(false);
    const { setUser } = useStateContext(); 
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        id: currUser?.id || "",
        name: currUser?.name || "",
        gender: currUser?.gender || "",
        address: currUser?.address || "",
        username: currUser?.username || "",
        email: currUser?.email || "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsLoading(true);

        try {
            const response = await axios.patch(
                "/update/user",
                formData,
            );
            alert(response.data.message);
            setUser(response.data.user);
        } catch (error) {
            alert(error.response?.data?.message);
        } finally {
            setIsLoading(false);
        }
    }

const handleLogout = async () => {
    setIsLoading(true);
    try {
        await axios.post("/logout");

        localStorage.removeItem("Access_Token");
        localStorage.removeItem("user");
        localStorage.removeItem("userType");

        setUser(null);
        
        //navigate("/login");
        window.location.href = "/login";


    } catch (error) {
        alert("Logout failed: " + (error.response?.data?.message || error.message));
    } finally {
        setIsLoading(false);
    }
};


    return (
        <div className="page-container">
            <Header />
            <main className="profile-page">
                <h2>Profile User Page</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div>
                            <label>Name</label>
                            <input 
                                type="text"
                                name="name"
                                value={formData?.name}
                                placeholder="Enter name here"
                                onChange={handleChange}
                                />
                        </div>
                        <div>
                            <label>Gender</label>
                            <select name="gender" onChange={handleChange}>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                        </div>
                    </div>
                    <div className="form-row">
                        <div>
                            <label>Username</label>
                            <input 
                            type="text"
                            name="username"
                            value={formData?.username}
                            placeholder="Enter username here"
                            onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label>Password</label>
                            <input type="password" value="********" readOnly />
                        </div>
                    </div>
                    <div className="form-row">
                        <div>
                            <label>Address</label>
                            <input 
                            type="text"
                            name="address"
                            value={formData?.address}
                            placeholder="Enter address here"
                            onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label>Email</label>
                            <input 
                            type="email"
                            name="email"
                            value={formData?.email}
                            placeholder="Enter email here"
                            onChange={handleChange}
                            />
                        </div>
                    </div>
                    <div className="button-row">
                        <button type="submit" disabled={isLoading}>
                            {isLoading ? "Loading..." : "Edit"}
                        </button>
                        <button type="button" onClick={handleLogout} disabled={isLoading}>
                            {isLoading ? "Loading..." : "Sign Out"}
                        </button>
                    </div>
                </form>
            </main>
            <Footer />
        </div>
    );
}
