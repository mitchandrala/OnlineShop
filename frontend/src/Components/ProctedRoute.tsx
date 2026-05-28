// import React from 'react'
import { Navigate, Outlet } from "react-router-dom";
import ROUTES from "../api/routes";
import { useAppSelector } from "../redux/hooks/hooks";

const ProctedRoute = () => {
    const {user} = useAppSelector((state)=> state.auth);

  return (
    <>
      {
        user ? <Outlet/> : <Navigate to={ROUTES.LOGIN} />
      }
    </>
  )
}

export default ProctedRoute;
