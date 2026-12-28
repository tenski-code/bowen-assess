import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Navigate, Outlet } from 'react-router'
import { SpinnerLoader } from "@/components/Spinner"

const ProtectedRoute = () => {
  const {isLoggedIn,isLoading} = useAuth()
  
  if(isLoading) return <SpinnerLoader />

  return !isLoggedIn ? <Navigate to='/login' replace /> : <Outlet/>
}

export default ProtectedRoute