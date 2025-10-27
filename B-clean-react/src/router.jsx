import { createBrowserRouter, Navigate } from "react-router-dom";
import CompanyProfilePage from "./views/CompanyProfilePage";
import UserProfilePage from "./views/UserProfilePage";
import LoginPage from "./views/LoginPage.jsx";
import SignUpPage from "./views/SignUpPage.jsx";
import GuidancePage from "./views/GuidancePage.jsx";
import GuestLayout from "./components/GuestLayout.jsx";
import DefaultLayout from "./components/DefaultLayout.jsx";
import RequireUserType from "./components/RequireUserType.jsx";
import DashboardCompany from "./views/DashboardCompany.jsx";
import ContentPage from "./views/ContentPage.jsx";
import PaymentPage from "./views/PaymentPage.jsx";
import AdminPage from "./views/AdminPage.jsx";
import DashboardUser from "./views/DashboardUser.jsx";
import DashboardRedirect from "./components/DashboardRedirect.jsx";
import ProfileRedirect from "./components/ProfileRedirect.jsx";
import MarketplacePage from "./views/MarketplacePage.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <GuestLayout />,
        children: [
            {
                path: "",
                element: <LoginPage />,
            },
            {
                path: "login",
                element: <LoginPage />,
            },
            {
                path: "signup",
                element: <SignUpPage />,
            },
        ],
    },
    {
        path: "/",
        element: <DefaultLayout />,
        children: [
            {
                path: "profile",
                children: [
                    {
                        index: true,
                        element: <ProfileRedirect />,
                    },
                    {
                        path: "company",
                        element: 
                        <RequireUserType type="company">
                            <CompanyProfilePage />,
                        </RequireUserType>
                    },
                    {
                        path: "user",
                        element: 
                        <RequireUserType type="user">
                            <UserProfilePage />,
                        </RequireUserType>
                    },
                ]
            },
            {
                path: "admin",
                element: 
                <RequireUserType type="admin">
                    <AdminPage />
                </RequireUserType>
            },
            {
                path: "payment",
                element: <PaymentPage />,
            },
            {
                path: "marketplace",
                element: <MarketplacePage />,
            },
            
            {
                path: "guidance",
                element: <GuidancePage />,
            },
            {
                path: "content",
                element: <ContentPage />,
            },
            {
                path: "/marketplace",
                element: <MarketplacePage />
            },
            {
                path: "dashboard",
                children: [
                    {
                        index: true,
                        element: <DashboardRedirect />,
                    },
                    {
                        path: "company",
                        element: 
                        <RequireUserType type="company">
                            <DashboardCompany />,
                        </RequireUserType>
                    },
                    {
                        path: "user",
                        element: 
                        <RequireUserType type="user">
                            <DashboardUser />,
                        </RequireUserType>
                    }
                ]
            }
        ],
    },
    {
        path: "*",
        element: <h1>Page Not Found</h1>,
    },
]);

export default router;
