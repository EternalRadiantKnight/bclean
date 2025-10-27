import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useStateContext } from '../contexts/ContextProvider'

export default function GuestLayout() {
  const {token, userType } = useStateContext()

  if (token) {
    if (userType === 'company') {
      return <Navigate to="/profile/company" replace />;
    }else if (userType === 'user'){
      return <Navigate to="/profile/user" replace />;
    }else if (userType === 'admin') {
      return <Navigate to="/admin" replace />;
    }
  }
  
  return (
    <div>
      <Outlet />
    </div>
  )
}
