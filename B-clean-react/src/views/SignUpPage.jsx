import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../axios-client";
import Header from "../components/Header2";
import Footer from "../components/Footer";
import { useStateContext } from "../contexts/ContextProvider";
import Mata1 from "../assets/mata_1.png";
import Mata2 from "../assets/mata_2.png";

const SignUpPage = () => {
    const { setUser } = useStateContext();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        userType: "user",
    });

    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("/signup", formData);
            alert(response.data.message);
            setUser(response.data.user);
            navigate("/login");
        } catch (error) {
            alert(error.response?.data?.message || "Sign up failed");
        }
    };

    return (
        <div className="page-container">
            <Header />
            <main className="form-container">
                <h2>Sign Up</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        required
                    />
                    <div style={{ position: "relative" }}>
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Password"
                            onChange={handleChange}
                            required
                        />
                        <img src={showPassword ? Mata1 : Mata2}
                        alt="Toggle Password Visibility"
                        onClick={togglePasswordVisibility}
                        className="toggle-password-icon"
                        />
                    </div>
                    <select name="userType" onChange={handleChange}>
                        <option value="user">User</option>
                        <option value="company">Company</option>
                    </select>
                    <button type="submit">Sign Up</button>
                </form>
                <p>
                    Already have an account? <a href="/login">Click here</a>
                </p>
            </main>
            <Footer />
        </div>
    );
};

export default SignUpPage;
