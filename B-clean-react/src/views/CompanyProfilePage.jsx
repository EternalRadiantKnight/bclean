import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import axios from "../axios-client";
import Footer from "../components/Footer";
import { useStateContext } from "../contexts/ContextProvider";
import "./ProfilePage.css";
import { useNavigate } from "react-router-dom";

export default function CompanyProfilePage() {

  const currUser = JSON.parse(localStorage.getItem("user"));
  const [isLoading, setIsLoading] = useState(false);
  const { user, token, userType, setUser, setToken, setUserType } = useStateContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: currUser?.id || "",
    name: currUser?.name || "",
    address: currUser?.address || "",
    username: currUser?.username || "",
    email: currUser?.email || "",
  })

  const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

  const handleSubmit = async (e) => {
    e.preventDefault()

    setIsLoading(true);

        try {
            const response = await axios.patch(
              "/update/company", 
              formData,);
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
        // navigate("/login");
      } catch (error) {
        alert("Logout failed: " + (error.response?.data?.message || error.message));
        setIsLoading(false);
        return; // stop
      }
      localStorage.removeItem("Access_Token");
      localStorage.removeItem("user");
      localStorage.removeItem("userType");
      setUser(null);
      setToken(null);
      setUserType(null);
      setIsLoading(false);
  };  

  useEffect(() => {
    // console.log(user, token, userType);
    if (!user && !token && !userType) {
      navigate("/login");
    }
  }, [user, token, userType, navigate]);

  return (
    <div className="page-container">
      <Header />
      <main className="profile-page">
        <h2>Profile Perusahaan Page</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div>
              <label>Company Name</label>
              <input 
              type="text" 
              name="name"
              value={formData?.name}
              placeholder="Enter company name here" 
              onChange={handleChange}
              />
            </div>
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
          </div>
          <div className="form-row">
            <div>
              <label>Username</label>
              <input 
              type="text"
              name="username"
              value={formData?.username}
              placeholder="Enter Username here"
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
