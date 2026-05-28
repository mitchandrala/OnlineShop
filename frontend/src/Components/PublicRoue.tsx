// import React from 'react'

import { Navigate, Outlet } from "react-router-dom";
import ROUTES from "../api/routes";
import { useAppSelector } from "../redux/hooks/hooks";

const PublicRoue = () => {
    const {user} = useAppSelector((state)=> state.auth);
  return (
    <>
      {
        !user ? <Outlet /> : <Navigate to={ROUTES.HOME} />
      }
    </>
  )
}

export default PublicRoue
