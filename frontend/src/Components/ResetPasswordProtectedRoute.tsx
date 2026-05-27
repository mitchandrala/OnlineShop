// import React from 'react'

import { Navigate, Outlet } from 'react-router-dom';
import ROUTES from '../api/routes';
import { useAppSelector } from '../redux/hooks/hooks';

const ResetPasswordProtectedRoute = () => {
    const {resetEmail} = useAppSelector((state)=> state.auth);
  return (
    <>
      {
        resetEmail ? <Outlet /> : <Navigate to={ROUTES.FORGOT_PASSWORD}/>
      }
    </>
  )
}

export default ResetPasswordProtectedRoute
