// import React from 'react'
import type { RootState } from '../Type/types';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const ResetPasswordProtectedRoute = () => {
    const {resetEmail} = useSelector((state: RootState)=> state.auth);
  return (
    <>
      {
        resetEmail ? <Outlet /> : <Navigate to="/forgot-password"/>
      }
    </>
  )
}

export default ResetPasswordProtectedRoute
