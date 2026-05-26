// import React from 'react'

import { useSelector } from "react-redux"
import type { RootState } from "../Type/types"
import { Navigate, Outlet } from "react-router-dom";

const PublicRoue = () => {
    const {user} = useSelector((state: RootState)=> state.auth);
  return (
    <>
      {
        !user ? <Outlet /> : <Navigate to="/" />
      }
    </>
  )
}

export default PublicRoue
