import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useStateContext } from '../contexts/ContextProvider'

export default function ProfileRedirect() {
  const { token, userType } = useStateContext();

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (userType === "company") {
    return <Navigate to="/profile/company" replace />;
  }
  if (userType === "user") {
    return <Navigate to="/profile/user" replace />;
  }
  if (userType === "admin") {
    return <Navigate to="/admin" replace />;
  }
  // fallback if userType is missing or unknown
  return <Navigate to="/login" replace />;
}
