// import React from 'react'
import { Navigate, Outlet } from "react-router-dom";
import type { RootState } from "../Type/types";
import { useSelector } from 'react-redux'

const ProctedRoute = () => {
    const {user} = useSelector((state: RootState)=> state.auth);

  return (
    <>
      {
        user ? <Outlet/> : <Navigate to="/login" />
      }
    </>
  )
}

export default ProctedRoute;
