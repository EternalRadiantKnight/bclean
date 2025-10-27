import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useStateContext } from '../contexts/ContextProvider'

export default function DashboardRedirect() {
  const { token, userType } = useStateContext();

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (userType === "company") {
    return <Navigate to="/dashboard/company" replace />;
  }
  if (userType === "user") {
    return <Navigate to="/dashboard/user" replace />;
  }
  // fallback if userType is missing or unknown
  return <Navigate to="/login" replace />;
}
