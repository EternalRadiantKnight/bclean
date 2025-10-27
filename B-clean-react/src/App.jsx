import React from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";
import LoginPage from "./views/LoginPage.jsx";
import SignUpPage from "./views/SignUpPage.jsx";
import UserProfilePage from "./views/UserProfilePage";
import CompanyProfilePage from "./views/CompanyProfilePage";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignUpPage />} />
                <Route path="/user-profile" element={<UserProfilePage />} />
                <Route
                    path="/company-profile"
                    element={<CompanyProfilePage />}
                />
            </Routes>
        </Router>
    );
}

export default App;
