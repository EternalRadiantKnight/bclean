import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ContextProvider } from "../src/contexts/ContextProvider.jsx";
import { RouterProvider } from "react-router-dom";
import router from "./router.jsx";
import "./index.css";
import './views/style.css';

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ContextProvider>
            <RouterProvider router={router} />
        </ContextProvider>
    </StrictMode>
);
