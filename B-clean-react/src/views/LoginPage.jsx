import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../axios-client";
import Header from "../components/Header2";
import Footer from "../components/Footer";
import { useStateContext } from "../contexts/ContextProvider";
import Mata1 from "../assets/mata_1.png";
import Mata2 from "../assets/mata_2.png";

const LoginPage = () => {
    const [formData, setFormData] = useState({ username: "", password: "" });
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { setUser, setUserType, setToken } = useStateContext();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsLoading(true);

        try {
            const response = await axios.post("/login", formData);
            alert(response.data.message);
            setUser(response.data.user);
            setUserType(response.data.user.user_type);
            setToken(response.data.token);
            navigate("/");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                    "Login failed, Both fields are required"
            );
        } finally {
            setIsLoading(false);
        }
    };

    const togglePasswordVisibility = () => setShowPassword(!showPassword);

    return (
        <div className="page-container">
            {" "}
            {/* Wrapper halaman */}
            <Header />
            <main className="form-container">
                {" "}
                {/* Konten utama */}
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        onChange={handleChange}
                    />

                    <div style={{ position: "relative" }}>
                        <input type={showPassword ? "text" : "password"}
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
                    <button type="submit" disabled={isLoading}>
                        {isLoading ? "Loading..." : "Login"}
                    </button>
                </form>
                <p>
                    Don't have an account? <a href="/signup">Click here</a>
                </p>
            </main>
            <Footer />
        </div>
    );
};

export default LoginPage;
